/**
 * 记录 id 生成:fetch / XHR / JSONP 共用。
 * 前缀标识标签页会话——同源多标签页写同一个 IndexedDB,纯数字 id 会互相覆盖。
 */
let seq = 0;
const TAB_ID = Math.random().toString(36).slice(2, 10);

export function nextRecordId(): string {
  return `${TAB_ID}-${++seq}`;
}
