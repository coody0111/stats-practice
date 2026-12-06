# 統計學練習題

統計學練習題的教學網站：觀念筆記、23 題題目與解答。解答預設收起，可依主題、解答狀態篩選，並記錄完成進度和寫錯次數（正字，存在讀者自己的瀏覽器）。

設計風格採用 [taste-skill-classics](https://github.com/Leonxlnx/taste-skill-classics) 的 minimalist-skill：暖色單色調、襯線大標題、細框 bento 卡片。

## 怎麼更新內容

只要改 `website.md`，推上 GitHub 後網站就會自動更新。寫法沿用原本的格式：

| 要做的事 | 寫法 |
|---|---|
| 新增題目 | 在 `## 第 X–Y 題` 底下加 `### 24.` |
| 加考點 | 在 `### N.` 下面第一行寫 `**考點**：⋯⋯` |
| 加解答 | 題目下面加 `#### 解答`，再寫內容 |
| 只有部分解答 | 標題寫 `#### 解答（討論過的部分）` |
| 還沒討論 | 寫一行 `> 解答：尚未討論` |
| 數學式 | `$...$` 行內、`$$...$$` 獨立一行；金額寫 `\$110,000` |
| 原題編號 | 更新最後的 `## 題號對照表` |

新增題目後，記得在 `js/topics.js` 的 `QUESTION_TOPICS` 補上題號對應的主題，否則測試會提醒你。

## 本機預覽

網頁用 `fetch` 讀 `website.md`，直接雙擊 `index.html` 會讀不到，需要開一個本機伺服器：

```bash
python -m http.server 8000
# 打開 http://localhost:8000
```

## 測試

```bash
npm test
```

## 檔案

```
index.html       頁面骨架
css/style.css    樣式（亮色、暗色）
js/parse.js      把 website.md 拆成觀念筆記和題目
js/math.js       保護 LaTeX 不被 Markdown 弄壞
js/topics.js     主題分類
js/state.js      篩選與完成進度
js/app.js        組裝畫面
website.md       內容
```
