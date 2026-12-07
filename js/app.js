// 讀 website.md → 拆題目 → 渲染。篩選條件放在網址上，方便分享「只看迴歸題」這種連結。
import { parseDocument } from './parse.js';
import { protectMath, restoreMath } from './math.js';
import { TOPICS, QUESTION_TOPICS } from './topics.js';
import {
  addWrong, filterQuestions, loadDone, loadWrong, saveDone, saveWrong, tallyStrokes, toggleDone, topicCounts,
} from './state.js';

const SOURCE = 'website.md';
const TOPIC_BY_ID = new Map(TOPICS.map((t) => [t.id, t]));
const STATUS_LABEL = { solved: '完整解答', partial: '部分解答', pending: '尚未討論' };
const STATUS_TONE = { solved: 'green', partial: 'yellow', pending: 'muted' };

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const storage = (() => {
  try { return window.localStorage; } catch { return null; }
})();

let state = {
  questions: [],
  done: loadDone(storage),
  wrong: loadWrong(storage),
  filter: readFilterFromUrl(),
};

function readFilterFromUrl() {
  const p = new URLSearchParams(location.search);
  const topic = TOPIC_BY_ID.has(p.get('topic')) ? p.get('topic') : 'all';
  const status = p.get('status') in STATUS_LABEL ? p.get('status') : 'all';
  return { topic, status, hideDone: p.get('hide') === '1', onlyWrong: p.get('wrong') === '1' };
}

function writeFilterToUrl({ topic, status, hideDone, onlyWrong }) {
  const p = new URLSearchParams();
  if (topic !== 'all') p.set('topic', topic);
  if (status !== 'all') p.set('status', status);
  if (hideDone) p.set('hide', '1');
  if (onlyWrong) p.set('wrong', '1');
  const query = p.toString();
  history.replaceState(null, '', `${location.pathname}${query ? `?${query}` : ''}${location.hash}`);
}

function renderMarkdown(md) {
  const { text, items } = protectMath(md);
  const html = window.DOMPurify.sanitize(window.marked.parse(text, { gfm: true }));
  return restoreMath(html, items, (tex, displayMode) =>
    window.katex.renderToString(tex, { displayMode, throwOnError: false, strict: 'ignore' }));
}

function html(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === 'text') el.textContent = value;
    else if (key === 'html') el.innerHTML = value;
    else el.setAttribute(key, value);
  }
  for (const child of [].concat(children)) if (child) el.append(child);
  return el;
}

function prose(md) {
  const el = html('div', { class: 'prose', html: renderMarkdown(md) });
  for (const table of $$('table', el)) {
    const scroller = html('div', { class: 'table-scroll', tabindex: '0', role: 'region', 'aria-label': '表格，可左右捲動' });
    table.replaceWith(scroller);
    scroller.append(table);
  }
  return el;
}

const tag = (label, tone) => html('span', { class: `tag tone-${tone}`, text: label });

const plusMinus = () => html('span', { class: 'pm', 'aria-hidden': 'true' });

function doneButton(num) {
  const btn = html('button', {
    type: 'button', class: 'done-btn', 'data-done': String(num), 'aria-pressed': 'false',
    'aria-label': `第 ${num} 題標記為完成`,
    html: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect class="box" x="1.5" y="1.5" width="13" height="13" rx="3"/><path class="tick" d="M4.5 8.2l2.3 2.3 4.7-5"/></svg><span>完成</span>',
  });
  btn.addEventListener('click', () => {
    state = { ...state, done: toggleDone(state.done, num) };
    saveDone(storage, state.done);
    update();
  });
  return btn;
}

// 正字筆順：上橫、中豎、中橫、左豎、下橫
const TALLY_LINES = ['M2 2.5h12', 'M8 2.5v11', 'M8 8h5', 'M4 7v6.5', 'M1.5 13.5h13'];

function tallySvg(count) {
  return tallyStrokes(count).map((n) =>
    `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${TALLY_LINES.slice(0, n).join(' ')}"/></svg>`).join('');
}

function wrongControls(num) {
  const changeBy = (delta) => () => {
    state = { ...state, wrong: addWrong(state.wrong, num, delta) };
    saveWrong(storage, state.wrong);
    update();
  };
  const minus = html('button', { type: 'button', class: 'wrong__minus', 'aria-label': `第 ${num} 題寫錯次數減 1`, text: '−1' });
  const plus = html('button', { type: 'button', class: 'wrong__plus', 'aria-label': `第 ${num} 題寫錯次數加 1`, text: '寫錯 +1' });
  minus.addEventListener('click', changeBy(-1));
  plus.addEventListener('click', changeBy(1));
  return html('span', { class: 'wrong', 'data-wrong': String(num) }, [
    html('span', { class: 'wrong__tally', role: 'img' }),
    html('span', { class: 'wrong__count' }),
    minus, plus,
  ]);
}

function keyPointBlock(q) {
  if (!q.keyPoint) return null;
  const el = html('div', { class: 'keypoint' }, [html('span', { class: 'keypoint__label', text: '考點' })]);
  el.append(prose(q.keyPoint));
  return el;
}

// 考點藏在「看解答」裡，打開才看得到；沒有解答的題目改成「看考點」
function solutionBlock(q) {
  const keyPoint = keyPointBlock(q);
  if (!q.solutionMd && !keyPoint) return null; // 狀態標籤已經寫「尚未討論」
  const extra = q.solutionMd ? q.solutionLabel.replace(/^解答/, '') : '';
  const label = html('span', { class: 'solution__label', text: q.solutionMd ? '看解答' : '看考點' },
    extra ? html('small', { text: extra }) : null);
  return html('details', { class: 'solution' }, [
    html('summary', {}, [label, plusMinus()]),
    html('div', { class: 'solution__body' }, [keyPoint, q.solutionMd ? prose(q.solutionMd) : null]),
  ]);
}

function questionCard(q, index) {
  const topics = (QUESTION_TOPICS[q.num] ?? []).map((id) => TOPIC_BY_ID.get(id)).filter(Boolean);
  const meta = [q.group.replace(/^第.*?題/, '').replace(/[（）]/g, '').trim(), q.source].filter(Boolean).join(' · ');
  const head = html('div', { class: 'q__head' }, [
    html('span', { class: 'q__meta', text: meta ? `原題 ${meta}` : '' }),
    ...topics.map((t) => tag(t.label, t.tone)),
    tag(STATUS_LABEL[q.status], STATUS_TONE[q.status]),
    wrongControls(q.num),
    doneButton(q.num),
  ]);
  return html('li', { class: 'q reveal', id: `q${q.num}`, 'data-num': String(q.num), style: `--i:${index % 4}` }, [
    html('div', { class: 'q__num', 'aria-hidden': 'true', text: String(q.num).padStart(2, '0') }),
    html('div', { class: 'q__body' }, [
      html('h3', { class: 'visually-hidden', text: `第 ${q.num} 題` }),
      head, prose(q.bodyMd), solutionBlock(q),
    ]),
  ]);
}

function conceptItem(c, i) {
  return html('details', { class: 'acc', id: c.id }, [
    html('summary', {}, [
      html('span', { class: 'acc__num', text: String(i + 1).padStart(2, '0') }),
      html('span', { class: 'acc__title', text: c.title }),
      plusMinus(),
    ]),
    html('div', { class: 'acc__body' }, prose(c.md)),
  ]);
}

function setFilter(patch) {
  state = { ...state, filter: { ...state.filter, ...patch } };
  writeFilterToUrl(state.filter);
  update();
}

function buildTopicControls() {
  const counts = topicCounts(state.questions, QUESTION_TOPICS);
  const chips = [{ id: 'all', label: '全部主題' }, ...TOPICS].map((t) => {
    const chip = html('button', { type: 'button', role: 'radio', class: 'chip', 'data-topic': t.id, text: t.label });
    chip.addEventListener('click', () => setFilter({ topic: t.id }));
    return chip;
  });
  $('[data-topic-filter]').replaceChildren(...chips);

  const cards = TOPICS.map((t) => {
    const card = html('button', { type: 'button', class: 'tcard', 'aria-label': `只看${t.label}，共 ${counts[t.id] ?? 0} 題` }, [
      tag(t.label, t.tone),
      html('span', { class: 'tcard__n', html: `${counts[t.id] ?? 0}<small>題</small>` }),
    ]);
    card.addEventListener('click', () => {
      setFilter({ topic: t.id, status: 'all', hideDone: false, onlyWrong: false });
      $('#questions').scrollIntoView();
      $('#questions').focus({ preventScroll: true });
    });
    return card;
  });
  $('[data-topic-cards]').replaceChildren(...cards);
}

function bindStatusControls() {
  for (const btn of $$('[data-status-filter] button')) {
    btn.addEventListener('click', () => setFilter({ status: btn.dataset.value }));
  }
  $('[data-hide-done]').addEventListener('change', (e) => setFilter({ hideDone: e.target.checked }));
  $('[data-only-wrong]').addEventListener('change', (e) => setFilter({ onlyWrong: e.target.checked }));
}

function updateSummary() {
  const total = state.questions.length;
  const doneCount = state.questions.filter((q) => state.done.has(q.num)).length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;
  $$('[data-done-count]').forEach((el) => { el.textContent = doneCount; });
  $$('[data-total]').forEach((el) => { el.textContent = total; });
  $('[data-meter]').style.setProperty('--p', total ? doneCount / total : 0);
  $('.meter').setAttribute('aria-valuenow', String(pct));
  for (const el of $$('[data-count-status]')) {
    el.textContent = state.questions.filter((q) => q.status === el.dataset.countStatus).length;
  }
}

function updateControls() {
  const { topic, status, hideDone, onlyWrong } = state.filter;
  $$('[data-topic]').forEach((el) => el.setAttribute('aria-checked', String(el.dataset.topic === topic)));
  $$('[data-status-filter] button').forEach((el) => el.setAttribute('aria-checked', String(el.dataset.value === status)));
  $('[data-hide-done]').checked = hideDone;
  $('[data-only-wrong]').checked = onlyWrong;
}

function update() {
  const shown = filterQuestions(state.questions, QUESTION_TOPICS, state.filter, state.done, state.wrong);
  const visible = new Set(shown.map((q) => q.num));
  const list = $('[data-questions]');
  const cards = new Map($$('[data-questions] > .q').map((card) => [Number(card.dataset.num), card]));
  // 只看錯題時依錯誤次數排序，其他時候照題號；隱藏的卡片排在後面。
  const order = [...shown.map((q) => q.num), ...state.questions.map((q) => q.num).filter((n) => !visible.has(n))];
  // 只在順序真的改變時才移動卡片：移動含有焦點的元素會讓鍵盤焦點跳回頁首。
  const current = [...cards.keys()];
  if (order.some((num, i) => num !== current[i])) order.forEach((num) => list.append(cards.get(num)));
  for (const [num, card] of cards) {
    const isDone = state.done.has(num);
    card.hidden = !visible.has(num);
    card.classList.toggle('is-done', isDone);
    const btn = $('[data-done]', card);
    btn.setAttribute('aria-pressed', String(isDone));
    $('span', btn).textContent = isDone ? '已完成' : '完成';
    const count = state.wrong[num] ?? 0;
    const box = $('[data-wrong]', card);
    box.classList.toggle('has-wrong', count > 0);
    const tally = $('.wrong__tally', box);
    tally.innerHTML = tallySvg(count);
    tally.setAttribute('aria-label', `寫錯 ${count} 次`);
    $('.wrong__count', box).textContent = count > 0 ? String(count) : '';
    $('.wrong__minus', box).hidden = count === 0;
  }
  $('[data-result-count]').textContent = `顯示 ${visible.size} / ${state.questions.length} 題`;
  $('[data-empty]').hidden = visible.size > 0;
  updateControls();
  updateSummary();
}

function setupReveal() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  document.documentElement.classList.add('reveal-ready');
  $$('.reveal').forEach((el) => io.observe(el));
}

function openFromHash() {
  const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target?.tagName === 'DETAILS') target.open = true;
  target?.scrollIntoView();
}

async function init() {
  const loading = $('[data-loading]');
  try {
    if (!window.marked || !window.katex || !window.DOMPurify) throw new Error('外部程式庫沒有載入，請檢查網路連線。');
    const res = await fetch(SOURCE, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`讀不到 ${SOURCE}（HTTP ${res.status}）`);
    const doc = parseDocument(await res.text());
    state = { ...state, questions: doc.questions };
    if (doc.title) $('[data-title]').textContent = doc.title;

    $('[data-concepts]').replaceChildren(...doc.concepts.map(conceptItem));
    $('[data-questions]').replaceChildren(...doc.questions.map(questionCard));
    buildTopicControls();
    bindStatusControls();
    update();
    loading.remove();
    setupReveal();
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
  } catch (err) {
    loading.textContent = `載入失敗：${err instanceof Error ? err.message : '未知錯誤'}`;
    loading.classList.add('is-error');
  }
}

init();
