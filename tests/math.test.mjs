import { test } from 'node:test';
import assert from 'node:assert/strict';
import { protectMath, restoreMath } from '../js/math.js';

test('extracts inline math into tokens', () => {
  const { text, items } = protectMath('令 $x+1$ 與 $y$');
  assert.equal(items.length, 2);
  assert.deepEqual(items[0], { tex: 'x+1', display: false });
  assert.ok(!text.includes('$'));
});

test('extracts display math before inline math', () => {
  const { text, items } = protectMath('前\n\n$$a_1 = \\frac{b}{c}$$\n\n後 $z$');
  assert.deepEqual(items[0], { tex: 'a_1 = \\frac{b}{c}', display: true });
  assert.deepEqual(items[1], { tex: 'z', display: false });
  assert.ok(text.startsWith('前'));
});

test('keeps escaped dollar signs as literal money', () => {
  const { text, items } = protectMath('cost was \\$110,000 and sales \\$675,000.');
  assert.equal(items.length, 0);
  const html = restoreMath(text, items, () => 'X');
  assert.equal(html, 'cost was $110,000 and sales $675,000.');
});

test('display math may span lines', () => {
  const { items } = protectMath('$$\na\n+b\n$$');
  assert.equal(items.length, 1);
  assert.equal(items[0].display, true);
  assert.equal(items[0].tex.trim(), 'a\n+b');
});

test('restoreMath calls renderer with tex and display flag', () => {
  const { text, items } = protectMath('A $p$ B $$q$$');
  const out = restoreMath(text, items, (tex, display) => `[${display ? 'D' : 'I'}:${tex}]`);
  assert.equal(out, 'A [I:p] B [D:q]');
});

test('tokens survive markdown-like processing untouched', () => {
  const { text } = protectMath('**粗體** $\\mathbf{1}_{2}$');
  assert.ok(!/[_*\\]/.test(text.replace('**粗體**', '')));
});
