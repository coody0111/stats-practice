// 主題分類。新增題目時，在 QUESTION_TOPICS 補上題號對應的主題 id 即可。

export const TOPICS = Object.freeze([
  { id: 'sampling', label: '抽樣分配', tone: 'blue' },
  { id: 'ci', label: '信賴區間', tone: 'green' },
  { id: 'test', label: '假設檢定', tone: 'red' },
  { id: 'variance', label: '變異數推論', tone: 'yellow' },
  { id: 'regression', label: '迴歸與相關', tone: 'blue' },
  { id: 'anova', label: '變異數分析', tone: 'green' },
  { id: 'chisq', label: '卡方檢定', tone: 'yellow' },
]);

export const QUESTION_TOPICS = Object.freeze({
  1: ['variance', 'ci'],
  2: ['regression'],
  3: ['anova', 'ci'],
  4: ['test', 'ci'],
  5: ['ci', 'test'],
  6: ['sampling'],
  7: ['sampling'],
  8: ['test'],
  9: ['regression'],
  10: ['sampling'],
  11: ['chisq'],
  12: ['anova'],
  13: ['sampling'],
  14: ['sampling', 'variance'],
  15: ['regression'],
  16: ['test'],
  17: ['regression'],
  18: ['variance', 'ci'],
  19: ['chisq'],
  20: ['regression'],
  21: ['anova'],
  22: ['anova', 'ci'],
  23: ['test'],
});
