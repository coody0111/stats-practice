// 篩選與完成進度。純函式；儲存只存在讀者自己的瀏覽器，讀寫失敗時當作沒有紀錄。

const STORAGE_KEY = 'stats-practice:done';

/**
 * @param {{num:number,status:string}[]} questions
 * @param {Record<number,string[]>} topicMap
 * @param {{topic:string,status:string,hideDone:boolean}} filter
 * @param {Set<number>} done
 */
export function filterQuestions(questions, topicMap, filter, done) {
  return questions.filter((q) => {
    if (filter.topic !== 'all' && !(topicMap[q.num] ?? []).includes(filter.topic)) return false;
    if (filter.status !== 'all' && q.status !== filter.status) return false;
    if (filter.hideDone && done.has(q.num)) return false;
    return true;
  });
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
