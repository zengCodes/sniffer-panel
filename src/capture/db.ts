import type { CapturedRecord } from '../types';

const DB_NAME = 'sniffer-panel';
const VERSION = 2;
const STORE = 'records';

/** 保留窗口:超过该条数删最旧 */
const MAX_RECORDS = 1000;
/** 记录保留时长 */
const TTL_MS = 7 * 24 * 60 * 60 * 1000;

/** IndexedDB 薄封装:全部失败静默降级,不影响页面与内存面板 */
class SnifferDB {
  private p: Promise<IDBDatabase | null> | null = null;

  private open(): Promise<IDBDatabase | null> {
    if (!this.p) {
      this.p = new Promise((resolve) => {
        try {
          const req = indexedDB.open(DB_NAME, VERSION);
          req.onupgradeneeded = (ev) => {
            const idb = req.result;
            const tx = req.transaction;
            const oldVersion = (ev as IDBVersionChangeEvent).oldVersion;
            let store: IDBObjectStore;
            if (!idb.objectStoreNames.contains(STORE)) {
              store = idb.createObjectStore(STORE, { keyPath: 'id' });
            } else {
              store = tx!.objectStore(STORE);
              // v2 新增 ts 索引;v1 为整条存储(含 body),结构不兼容,开发期数据直接重置
              if (oldVersion < 2) store.clear();
            }
            if (!store.indexNames.contains('ts')) store.createIndex('ts', 'ts');
          };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => resolve(null);
          req.onblocked = () => resolve(null);
        } catch {
          resolve(null);
        }
      });
    }
    return this.p;
  }

  private async tx<T>(
    mode: IDBTransactionMode,
    fn: (store: IDBObjectStore) => IDBRequest<T>,
  ): Promise<T | null> {
    const idb = await this.open();
    if (!idb) return null;
    return new Promise((resolve) => {
      try {
        const t = idb.transaction(STORE, mode);
        const req = fn(t.objectStore(STORE));
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  put(record: CapturedRecord): void {
    void this.tx('readwrite', (s) => s.put(record));
  }

  get(id: string): Promise<CapturedRecord | null> {
    return this.tx<CapturedRecord>('readonly', (s) => s.get(id) as IDBRequest<CapturedRecord>);
  }

  clear(): Promise<unknown> {
    return this.tx('readwrite', (s) => s.clear());
  }

  all(): Promise<CapturedRecord[] | null> {
    return this.tx<CapturedRecord[]>('readonly', (s) => s.getAll() as IDBRequest<CapturedRecord[]>);
  }

  /**
   * 启动清理:删除超过 TTL 的过期记录,并把总量裁剪到 MAX_RECORDS。
   * 在持久化开启时由 main.ts 调用;清空按钮走 clear()。
   */
  purge(now: number): Promise<void> {
    return new Promise((resolve) => {
      void (async () => {
        const idb = await this.open();
        if (!idb) return resolve();
        try {
          const t = idb.transaction(STORE, 'readwrite');
          const store = t.objectStore(STORE);
          const idx = store.index('ts');

          // 1) 过期记录:按 ts 索引扫到 cutoff 为止
          const expired = idx.openCursor(IDBKeyRange.upperBound(now - TTL_MS));
          expired.onsuccess = () => {
            const c = expired.result;
            if (!c) {
              // 2) 超量:按 ts 升序删最旧,裁剪到上限
              const cnt = store.count();
              cnt.onsuccess = () => {
                const over = Math.max(0, cnt.result - MAX_RECORDS);
                let n = 0;
                const oldest = idx.openCursor();
                oldest.onsuccess = () => {
                  const cc = oldest.result;
                  if (!cc || n >= over) return;
                  store.delete(cc.primaryKey);
                  n++;
                  cc.continue();
                };
              };
              return;
            }
            store.delete(c.primaryKey);
            c.continue();
          };
          t.oncomplete = () => resolve();
          t.onerror = () => resolve();
          t.onabort = () => resolve();
        } catch {
          resolve();
        }
      })();
    });
  }
}

export const db = new SnifferDB();
