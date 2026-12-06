# 正字記錯與每題考點 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 每題可以記錄寫錯次數（正字顯示、可篩選排序），並顯示每題的考點。

**Architecture:** 錯誤次數沿用 `js/state.js` 的純函式 + localStorage 模式；考點寫在 `website.md`，由 `js/parse.js` 抽出成 `q.keyPoint`；`js/app.js` 負責渲染與事件。

**Tech Stack:** 原生 ES modules、marked + KaTeX + DOMPurify（CDN）、`node --test`。

**Spec:** `docs/superpowers/specs/2026-12-06-wrong-tally-and-key-points-design.md`

## Global Constraints

- localStorage key：`stats-practice:wrong`，值為 JSON 物件 `{ "<題號>": <正整數> }`；讀寫失敗當作沒有紀錄。
- 網址參數：`wrong=1` 表示「只看錯過的題目」。
- 考點語法：題目內文中單獨一行 `**考點**：<文字>`（全形冒號）。
- 正字筆順：上橫、中豎、中橫、左豎、下橫；每 5 次一個完整「正」。
- 介面文字用繁體中文，用語具體、不用模糊形容（見使用者偏好）。
- 不做跨裝置同步、不做個人筆記。

## Review Focus

- localStorage 裡有壞資料（非物件、負數、小數、字串）→ 載入時丟掉不合法的項目，不讓頁面壞掉。
- 次數為 0 時按 −1 → 不會變負數，該題從紀錄中移除。
- 勾「只看錯過的題目」但沒有任何錯題 → 顯示「沒有符合條件的題目」。
- 取消「只看錯過的題目」→ 題目回到題號順序。
- 考點裡有數學式 `$...$` → 正常用 KaTeX 渲染。

---

### Task 1: 錯誤次數的狀態函式

**Files:**
- Modify: `js/state.js`
- Test: `tests/state.test.mjs`

**Interfaces:**
- Produces:
  - `addWrong(wrong: Record<number,number>, num: number, delta: 1|-1) => Record<number,number>`：回傳新物件；結果 ≤ 0 時刪掉該題。
  - `loadWrong(storage) => Record<number,number>`、`saveWrong(storage, wrong) => void`
  - `filterQuestions(questions, topicMap, filter, done, wrong = {})`：`filter.onlyWrong` 為 true 時只留 `wrong[num] ≥ 1`，並依次數由多到少、同次數依題號排序；否則順序不變。

- [ ] **Step 1: 寫失敗的測試**
  - `addWrong({}, 3, 1)` → `{3: 1}`；`addWrong({3: 1}, 3, -1)` → `{}`；`addWrong({}, 3, -1)` → `{}`；原物件不變。
  - `loadWrong` 對 `'{"3":6,"5":-1,"x":2,"7":1.5}'` → `{3: 6}`；對 `'[1,2]'`、`'not json'`、`null` storage → `{}`；`saveWrong` 後再 `loadWrong` 得到相同物件。
  - `filterQuestions(QS, TOPIC_MAP, {topic:'all',status:'all',hideDone:false,onlyWrong:true}, new Set(), {1: 2, 3: 5})` → 題號 `[3, 1]`；`{2: 1, 3: 1}` → `[2, 3]`；`onlyWrong:false` 時順序 `[1, 2, 3]`；`onlyWrong:true` 且 `wrong = {}` → `[]`。
- [ ] **Step 2: `npm test`，確認新測試失敗（函式未匯出）**
- [ ] **Step 3: 在 `js/state.js` 實作上述三個函式並擴充 `filterQuestions`**
- [ ] **Step 4: `npm test`，全部通過**
- [ ] **Step 5: Commit** `feat: wrong-answer tally state`

### Task 2: 解析考點

**Files:**
- Modify: `js/parse.js`
- Test: `tests/parse.test.mjs`

**Interfaces:**
- Produces: 每個 question 多一個 `keyPoint: string | null`（不含 `**考點**：` 前綴、已 trim）；`bodyMd` 不再包含那一行。

- [ ] **Step 1: 寫失敗的測試**
  - 題目內文含 `**考點**：單因子 ANOVA` → `keyPoint === '單因子 ANOVA'`，`bodyMd` 不含「考點」。
  - 沒有考點行的題目 → `keyPoint === null`。
  - 真實 `website.md`：23 題都有 `keyPoint`（Task 4 完成後才會通過——這一條在 Task 4 加）。
- [ ] **Step 2: `npm test`，確認失敗**
- [ ] **Step 3: 在 `buildQuestion` 中用 `/^\*\*考點\*\*：(.+)$/` 找出並移除該行**
- [ ] **Step 4: `npm test`，通過**
- [ ] **Step 5: Commit** `feat: parse key point line`

### Task 3: 介面（正字、按鈕、篩選、考點標示）

**Files:**
- Modify: `js/app.js`、`index.html`、`css/style.css`

**Interfaces:**
- Consumes: Task 1 的 `addWrong/loadWrong/saveWrong/filterQuestions`，Task 2 的 `q.keyPoint`。
- Produces: `tallySvg(count: number) => string`（在 `js/app.js` 內）。

- [ ] **Step 1: `state` 加 `wrong: loadWrong(storage)`；`filter` 加 `onlyWrong`，讀寫網址參數 `wrong=1`**
- [ ] **Step 2: 每題標頭加錯誤計數區：正字 SVG + 數字 + `−1`（次數 0 時隱藏）+ `寫錯 +1`；按下後 `addWrong` → `saveWrong` → `update()`**
  - `tallySvg`：每個字 16×16 的 SVG，5 條 `<line>`，依筆順畫出前 n 筆；次數 > 0 時字串為 `⌈count/5⌉` 個字。
- [ ] **Step 3: 篩選列在「隱藏已完成」後加 `<label class="switch"><input type="checkbox" data-only-wrong><span>只看錯過的題目</span></label>`；`update()` 依 `filterQuestions` 回傳順序重新排列卡片（`append` 依序移動），未勾選時恢復題號順序**
- [ ] **Step 4: 題目卡在內文前顯示考點：`<p class="keypoint"><strong>考點</strong> …</p>`，內容經 `renderMarkdown`（數學式要渲染）**
- [ ] **Step 5: CSS：錯誤計數用紅色系（`--red-bg`/`--red-ink`），考點標示用黃色系，與觀念補充的藍框區分；淺色、深色模式都要可讀**
- [ ] **Step 6: 驗證**：`npm test` 通過；headless Chrome 截圖確認 0、3、6 次的正字正確、勾選篩選後排序正確、深淺色模式正常；KaTeX 沒有錯誤
- [ ] **Step 7: Commit** `feat: wrong tally UI and key point display`

### Task 4: 撰寫 23 題考點

**Files:**
- Modify: `website.md`、`tests/parse.test.mjs`

- [ ] **Step 1: 在 `tests/parse.test.mjs` 的真實資料測試加上「23 題都有 keyPoint」，`npm test` 確認失敗**
- [ ] **Step 2: 每題 `### N.` 下方第一行加 `**考點**：…`，1～2 句：考的觀念 + 最容易卡住的步驟，數字與解答一致**
- [ ] **Step 3: `npm test` 通過；README「怎麼更新內容」表格加一列「考點：在題目下方寫 `**考點**：…`」**
- [ ] **Step 4: Commit** `docs: key point for every question`
