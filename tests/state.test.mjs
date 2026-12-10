import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  addWrong, filterQuestions, tallyStrokes, loadDone, loadWrong, saveDone, saveWrong, toggleDone, topicCounts,
} from '../js/state.js';
import { TOPICS, QUESTION_TOPICS } from '../js/topics.js';

const QS = [
  { num: 1, status: 'pending' },
  { num: 2, status: 'solved' },
  { num: 3, status: 'partial' },
];
const TOPIC_MAP = { 1: ['ci'], 2: ['ci', 'reg'], 3: ['reg'] };

test('filters by topic', () => {
  const out = filterQuestions(QS, TOPIC_MAP, { topic: 'reg', status: 'all', hideDone: false }, new Set());
  assert.deepEqual(out.map((q) => q.num), [2, 3]);
});

test('filters by status and hides finished questions', () => {
  const done = new Set([2]);
  const solvedOnly = filterQuestions(QS, TOPIC_MAP, { topic: 'all', status: 'solved', hideDone: false }, done);
  assert.deepEqual(solvedOnly.map((q) => q.num), [2]);
  const notDone = filterQuestions(QS, TOPIC_MAP, { topic: 'all', status: 'all', hideDone: true }, done);
  assert.deepEqual(notDone.map((q) => q.num), [1, 3]);
});

test('toggleDone returns a new set and leaves the old one alone', () => {
  const before = new Set([1]);
  const after = toggleDone(before, 2);
  assert.deepEqual([...after].sort(), [1, 2]);
  assert.deepEqual([...before], [1]);
  assert.deepEqual([...toggleDone(after, 1)], [2]);
});

test('topicCounts counts questions per topic', () => {
  assert.deepEqual(topicCounts(QS, TOPIC_MAP), { ci: 2, reg: 2 });
});

test('loadDone and saveDone round-trip through storage', () => {
  const mem = new Map();
  const storage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) };
  saveDone(storage, new Set([3, 5]));
  assert.deepEqual([...loadDone(storage)].sort(), [3, 5]);
});

test('loadDone survives broken or missing storage', () => {
  assert.equal(loadDone(null).size, 0);
  assert.equal(loadDone({ getItem: () => '{not json' }).size, 0);
  assert.equal(loadDone({ getItem: () => { throw new Error('blocked'); } }).size, 0);
  assert.equal(loadDone({ getItem: () => '["x", 4]' }).size, 1);
  assert.doesNotThrow(() => saveDone({ setItem: () => { throw new Error('full'); } }, new Set([1])));
});

test('every question 1-29 has at least one known topic', () => {
  const ids = new Set(TOPICS.map((t) => t.id));
  for (let n = 1; n <= 29; n += 1) {
    const list = QUESTION_TOPICS[n];
    assert.ok(list && list.length > 0, `question ${n} has no topic`);
    for (const id of list) assert.ok(ids.has(id), `unknown topic ${id} on ${n}`);
  }
});

const ALL = { topic: 'all', status: 'all', hideDone: false };

test('addWrong adds and removes one tally without touching the original', () => {
  const before = {};
  assert.deepEqual(addWrong(before, 3, 1), { 3: 1 });
  assert.deepEqual(before, {});
  assert.deepEqual(addWrong({ 3: 1 }, 3, -1), {});
  assert.deepEqual(addWrong({}, 3, -1), {}, 'never goes below zero');
  assert.deepEqual(addWrong({ 3: 5 }, 3, 1), { 3: 6 });
});

test('loadWrong keeps only positive whole counts', () => {
  const read = (raw) => loadWrong({ getItem: () => raw });
  assert.deepEqual(read('{"3":6,"5":-1,"x":2,"7":1.5,"8":"2"}'), { 3: 6 });
  assert.deepEqual(read('[1,2]'), {});
  assert.deepEqual(read('not json'), {});
  assert.deepEqual(read('null'), {});
  assert.deepEqual(loadWrong(null), {});
  assert.deepEqual(loadWrong({ getItem: () => { throw new Error('blocked'); } }), {});
});

test('saveWrong and loadWrong round-trip through storage', () => {
  const mem = new Map();
  const storage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) };
  saveWrong(storage, { 3: 6, 12: 1 });
  assert.deepEqual(loadWrong(storage), { 3: 6, 12: 1 });
  assert.doesNotThrow(() => saveWrong({ setItem: () => { throw new Error('full'); } }, { 1: 1 }));
});

test('onlyWrong keeps missed questions, most-missed first', () => {
  const pick = (wrong, onlyWrong = true) =>
    filterQuestions(QS, TOPIC_MAP, { ...ALL, onlyWrong }, new Set(), wrong).map((q) => q.num);
  assert.deepEqual(pick({ 1: 2, 3: 5 }), [3, 1]);
  assert.deepEqual(pick({ 2: 1, 3: 1 }), [2, 3], 'ties keep question order');
  assert.deepEqual(pick({ 1: 2, 3: 5 }, false), [1, 2, 3]);
  assert.deepEqual(pick({}), []);
});

test('tallyStrokes splits a count into 正 characters of five strokes', () => {
  assert.deepEqual(tallyStrokes(0), []);
  assert.deepEqual(tallyStrokes(3), [3]);
  assert.deepEqual(tallyStrokes(5), [5]);
  assert.deepEqual(tallyStrokes(6), [5, 1]);
  assert.deepEqual(tallyStrokes(12), [5, 5, 2]);
});

test('wrong counts are capped so bad data cannot freeze the page', () => {
  const read = (raw) => loadWrong({ getItem: () => raw });
  assert.deepEqual(read('{"3":1e308,"4":1000,"5":999}'), { 5: 999 });
  assert.deepEqual(addWrong({ 3: 999 }, 3, 1), { 3: 999 }, 'stops at 999');
});
