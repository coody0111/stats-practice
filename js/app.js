// 讀 website.md → 拆題目 → 渲染。篩選條件放在網址上，方便分享「只看迴歸題」這種連結。
import { parseDocument } from './parse.js';
import { protectMath, restoreMath } from './math.js';
import { TOPICS, QUESTION_TOPICS } from './topics.js';
import { filterQuestions, loadDone, saveDone, toggleDone, topicCounts } from './state.js';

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
  filter: readFilterFromUrl(),
};

function readFilterFromUrl() {
  const p = new URLSearchParams(location.search);
  const topic = TOPIC_BY_ID.has(p.get('topic')) ? p.get('topic') : 'all';
  const status = p.get('status') in STATUS_LABEL ? p.get('status') : 'all';
  return { topic, status, hideDone: p.get('hide') === '1' };
}

function writeFilterToUrl({ topic, status, hideDone }) {
  const p = new URLSearchParams();
  if (topic !== 'all') p.set('topic', topic);
  if (status !== 'all') p.set('status', status);
  if (hideDone) p.set('hide', '1');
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

function solutionBlock(q) {
  if (!q.solutionMd) {
    return html('p', { class: 'pending-note', text: '這題還沒討論，先自己試著寫寫看。' });
  }
  const extra = q.solutionLabel.replace(/^解答/, '');
  const label = html('span', { class: 'solution__label', text: '看解答' }, extra ? html('small', { text: extra }) : null);
  return html('details', { class: 'solution' }, [
    html('summary', {}, [label, plusMinus()]),
    html('div', { class: 'solution__body' }, prose(q.solutionMd)),
  ]);
}

function questionCard(q, index) {
  const topics = (QUESTION_TOPICS[q.num] ?? []).map((id) => TOPIC_BY_ID.get(id)).filter(Boolean);
  const meta = [q.group.replace(/^第.*?題/, '').replace(/[（）]/g, '').trim(), q.source].filter(Boolean).join(' · ');
  const head = html('div', { class: 'q__head' }, [
    html('span', { class: 'q__meta', text: meta ? `原題 ${meta}` : '' }),
    ...topics.map((t) => tag(t.label, t.tone)),
    tag(STATUS_LABEL[q.status], STATUS_TONE[q.status]),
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
      setFilter({ topic: t.id, status: 'all', hideDone: false });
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
  const { topic, status, hideDone } = state.filter;
  $$('[data-topic]').forEach((el) => el.setAttribute('aria-checked', String(el.dataset.topic === topic)));
  $$('[data-status-filter] button').forEach((el) => el.setAttribute('aria-checked', String(el.dataset.value === status)));
  $('[data-hide-done]').checked = hideDone;
}

function update() {
  const visible = new Set(filterQuestions(state.questions, QUESTION_TOPICS, state.filter, state.done).map((q) => q.num));
  for (const card of $$('[data-questions] > .q')) {
    const num = Number(card.dataset.num);
    const isDone = state.done.has(num);
    card.hidden = !visible.has(num);
    card.classList.toggle('is-done', isDone);
    const btn = $('[data-done]', card);
    btn.setAttribute('aria-pressed', String(isDone));
    $('span', btn).textContent = isDone ? '已完成' : '完成';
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
