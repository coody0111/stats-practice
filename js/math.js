// 先把 LaTeX 從 Markdown 中抽出來，避免 Markdown 解析器吃掉 _ * \ 等符號；
// Markdown 轉成 HTML 之後再放回去並交給 KaTeX 渲染。

const DOLLAR = '⁠DOLLAR⁠';
const token = (i) => `⟦${i}⟧`;
const TOKEN_RE = /⟦(\d+)⟧/g;

export function protectMath(source) {
  const items = [];
  const stash = (tex, display) => {
    items.push({ tex, display });
    return token(items.length - 1);
  };

  const text = source
    .replace(/\\\$/g, DOLLAR)
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => stash(tex, true))
    .replace(/\$([^\n$]+?)\$/g, (_, tex) => stash(tex, false));

  return { text, items };
}

export function restoreMath(html, items, render) {
  return html
    .replace(TOKEN_RE, (match, i) => {
      const item = items[Number(i)];
      return item ? render(item.tex, item.display) : match;
    })
    .replaceAll(DOLLAR, '$');
}
