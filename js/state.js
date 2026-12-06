// 篩選與完成進度。純函式；儲存只存在讀者自己的瀏覽器，讀寫失敗時當作沒有紀錄。

const STORAGE_KEY = 'stats-practice:done';
const WRONG_KEY = 'stats-practice:wrong';
// 次數上限：超過這個數字的紀錄視為壞資料，避免畫幾百萬個正字讓頁面卡住。
export const MAX_WRONG = 999;

/**
 * @param {{num:number,status:string}[]} questions
 * @param {Record<number,string[]>} topicMap
 * @param {{topic:string,status:string,hideDone:boolean,onlyWrong?:boolean}} filter
 * @param {Set<number>} done
 * @param {Record<number,number>} [wrong] 題號 → 寫錯次數
 */
export function filterQuestions(questions, topicMap, filter, done, wrong = {}) {
  const kept = questions.filter((q) => {
    if (filter.topic !== 'all' && !(topicMap[q.num] ?? []).includes(filter.topic)) return false;
    if (filter.status !== 'all' && q.status !== filter.status) return false;
    if (filter.hideDone && done.has(q.num)) return false;
    if (filter.onlyWrong && !(wrong[q.num] >= 1)) return false;
    return true;
  });
  // 只看錯題時，錯越多次排越前面；sort 是穩定排序，同次數維持題號順序。
  return filter.onlyWrong ? kept.sort((a, b) => wrong[b.num] - wrong[a.num]) : kept;
}

export function topicCounts(questions, topicMap) {
  const counts = {};
  for (const q of questions) {
    for (const id of topicMap[q.num] ?? []) counts[id] = (counts[id] ?? 0) + 1;
  }
  return counts;
}

export function toggleDone(done, num) {
  const next = new Set(done);
  if (next.has(num)) next.delete(num);
  else next.add(num);
  return next;
}

export function loadDone(storage) {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(list) ? list.filter(Number.isInteger) : []);
  } catch {
    return new Set();
  }
}

export function saveDone(storage, done) {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify([...done]));
  } catch {
    // 無痕模式或封鎖儲存時，進度只留在這次瀏覽。
  }
}

// ---------- 寫錯次數（正字） ----------

/** 回傳新物件；次數減到 0 就從紀錄移除，不會變成負數。 */
export function addWrong(wrong, num, delta) {
  const count = Math.min((wrong[num] ?? 0) + delta, MAX_WRONG);
  const next = { ...wrong };
  if (count > 0) next[num] = count;
  else delete next[num];
  return next;
}

export function loadWrong(storage) {
  try {
    const data = JSON.parse(storage?.getItem(WRONG_KEY) ?? 'null');
    if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
    const clean = {};
    for (const [key, value] of Object.entries(data)) {
      if (/^\d+$/.test(key) && Number.isInteger(value) && value > 0 && value <= MAX_WRONG) clean[key] = value;
    }
    return clean;
  } catch {
    return {};
  }
}

export function saveWrong(storage, wrong) {
  try {
    storage?.setItem(WRONG_KEY, JSON.stringify(wrong));
  } catch {
    // 無痕模式或封鎖儲存時，次數只留在這次瀏覽。
  }
}

/** 把次數拆成正字：每 5 次一個完整的「正」，最後一個字畫餘下的筆數。 */
export function tallyStrokes(count) {
  const strokes = [];
  for (let left = count; left > 0; left -= 5) strokes.push(Math.min(left, 5));
  return strokes;
}
