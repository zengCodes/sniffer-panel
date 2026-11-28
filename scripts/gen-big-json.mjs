/**
 * 生成大 JSON 测试文件:
 * - public/api/big.json  约 4.5MB(<5MB 内存阈值,可 JSON.parse,测 JSON 树懒展开)
 * - public/api/huge.json 约 12MB(>5MB,走 oversized:只存 IndexedDB,详情按需读取)
 * 运行:node scripts/gen-big-json.mjs
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

// 约 200KB 的超长文本(模拟 DevTools 渲染卡死的场景)
const longText = '《长文本段落》'.repeat(4096) + ' Lorem ipsum dolor sit amet. '.repeat(2048);

function makeItem(i) {
  return {
    id: 10_000 + i,
    guid: `c0ffee-${i.toString(16).padStart(8, '0')}-4b2e-9f1a-cc00ffee${i % 10}`,
    name: `数据节点 #${i}`,
    tags: Array.from({ length: 12 }, (_, k) => `tag-${i}-${k}`),
    metrics: {
      requests: i * 137,
      latencyMs: (i * 37) % 900,
      nested: { level1: { level2: { level3: { value: `deep-${i}`, weights: Array.from({ length: 20 }, (_, w) => w * i) } } } },
    },
    description: i % 25 === 0 ? longText : `普通描述文本 ${i},用于测试列表渲染密度。`,
  };
}

function makePayload(listSize) {
  return {
    code: 0,
    message: 'ok',
    meta: {
      generatedAt: new Date().toISOString(),
      purpose: `大响应体测试:${listSize} 条,含超长字符串与深层嵌套`,
    },
    data: {
      list: Array.from({ length: listSize }, (_, i) => makeItem(i)),
      summary: { total: listSize, fields: ['id', 'guid', 'name', 'tags', 'metrics', 'description'] },
    },
  };
}

mkdirSync(resolve(process.cwd(), 'public/api'), { recursive: true });

for (const [file, size] of [
  ['public/api/big.json', 500],
  ['public/api/huge.json', 1600],
]) {
  const payload = makePayload(size);
  writeFileSync(resolve(process.cwd(), file), JSON.stringify(payload));
  const sizeMB = (JSON.stringify(payload).length / 1024 / 1024).toFixed(2);
  console.log(`已生成 ${file}(${sizeMB} MB)`);
}
