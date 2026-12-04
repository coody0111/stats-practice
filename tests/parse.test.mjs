import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseDocument, parseMappingTable } from '../js/parse.js';

const SAMPLE = `# 標題

> 引言

## 目錄

- [觀念筆記](#觀念筆記)

---

## 觀念筆記

### 1. 第一則

內容一

### 2. 第二則

內容二

---

## 第 1–2 題

### 1.

題目一

> 解答：尚未討論

### 2.

題目二

#### 解答（討論過的部分）

部分解答，見[觀念筆記 2](#2-第二則)

- (2) 尚未討論

---

## 第 3 題（自編）

### 3.

題目三

#### 解答

完整解答

---

## 題號對照表

| 新題號 | 原本題號 | 新題號 | 原本題號 |
|---|---|---|---|
| 1 | 範例 9.5 | 3 | 題型 669 |
| 2 | 範例 12.1 | | |
`;

test('reads title and intro', () => {
  const doc = parseDocument(SAMPLE);
  assert.equal(doc.title, '標題');
  assert.match(doc.intro, /引言/);
});

test('collects concept notes with numeric ids', () => {
  const { concepts } = parseDocument(SAMPLE);
  assert.equal(concepts.length, 2);
  assert.deepEqual(concepts.map((c) => c.id), ['concept-1', 'concept-2']);
  assert.equal(concepts[1].title, '第二則');
  assert.match(concepts[0].md, /內容一/);
});

test('questions carry number, group, body and status', () => {
  const { questions } = parseDocument(SAMPLE);
  assert.deepEqual(questions.map((q) => q.num), [1, 2, 3]);
  const [q1, q2, q3] = questions;
  assert.equal(q1.status, 'pending');
  assert.equal(q1.solutionMd, null);
  assert.ok(!q1.bodyMd.includes('尚未討論'));
  assert.equal(q2.status, 'partial');
  assert.equal(q2.solutionLabel, '解答（討論過的部分）');
  assert.equal(q3.status, 'solved');
  assert.equal(q3.group, '第 3 題（自編）');
  assert.match(q3.solutionMd, /完整解答/);
});

test('rewrites concept anchors to stable ids', () => {
  const q2 = parseDocument(SAMPLE).questions[1];
  assert.match(q2.solutionMd, /\(#concept-2\)/);
});

test('drops horizontal rules and the table of contents', () => {
  const doc = parseDocument(SAMPLE);
  const all = JSON.stringify(doc);
  assert.ok(!all.includes('---'));
  assert.ok(!all.includes('#觀念筆記'));
});

test('attaches source numbers from the mapping table', () => {
  const { questions } = parseDocument(SAMPLE);
  assert.equal(questions[0].source, '範例 9.5');
  assert.equal(questions[2].source, '題型 669');
});

test('mapping table expands ranges', () => {
  const map = parseMappingTable(['| 14–18 | 自編類似題 | 19 | 題型 669 |']);
  assert.equal(map.get(14), '自編類似題');
  assert.equal(map.get(18), '自編類似題');
  assert.equal(map.get(19), '題型 669');
});

test('parses the real website.md into 23 questions', () => {
  const md = readFileSync(new URL('../website.md', import.meta.url), 'utf8');
  const doc = parseDocument(md);
  assert.equal(doc.questions.length, 23);
  assert.equal(doc.concepts.length, 3);
  assert.match(doc.concepts[2].title, /^中央極限定理/);
  assert.ok(!doc.concepts.some((c) => c.title.includes('英文')));
  assert.match(doc.concepts[2].md, /\(#q6\)/, 'question links stay untouched');
  const byNum = Object.fromEntries(doc.questions.map((q) => [q.num, q.status]));
  assert.equal(byNum[1], 'pending');
  assert.equal(byNum[4], 'partial');
  assert.equal(byNum[5], 'solved');
  assert.equal(byNum[23], 'pending');
  assert.equal(doc.questions[13].source, '自編類似題');
});

test('handles CRLF line endings', () => {
  const doc = parseDocument(SAMPLE.replace(/\n/g, '\r\n'));
  assert.equal(doc.questions.length, 3);
});
