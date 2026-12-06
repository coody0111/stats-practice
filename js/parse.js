// 把 website.md 拆成網站需要的資料結構。純字串處理，不碰 DOM，方便在 Node 測試。
//
// 約定（沿用 website.md 現有寫法）：
//   ## 觀念筆記        底下的 ### N. 標題   → 觀念筆記
//   ## 第 X–Y 題 ...   底下的 ### N.        → 題目
//   #### 解答...                           → 解答開始
//   > 解答：尚未討論                        → 尚未討論
//   **考點**：...（題目內文中單獨一行）       → 考點
//   ## 題號對照表                           → 原本題號

const CONCEPT_HEADING = '觀念筆記';
const TOC_HEADING = '目錄';
const MAPPING_HEADING = '題號對照表';
const PENDING_LINE = /^>\s*解答：尚未討論\s*$/;
const PARTIAL_MARK = /討論過的部分|尚未討論/;
const KEY_POINT_LINE = /^\*\*考點\*\*：(.+)$/;

const heading = (line, level) => {
  const prefix = `${'#'.repeat(level)} `;
  return line.startsWith(prefix) ? line.slice(prefix.length).trim() : null;
};

const joinBlock = (lines) => lines.join('\n').trim();

const rewriteConceptLinks = (md) => md.replace(/\]\(#(\d+)-[^)]*\)/g, '](#concept-$1)');

export function parseMappingTable(rows) {
  const map = new Map();
  for (const row of rows) {
    const cells = row.split('|').slice(1, -1).map((c) => c.trim());
    for (let i = 0; i + 1 < cells.length; i += 2) {
      const range = cells[i].match(/^(\d+)(?:\s*[–-]\s*(\d+))?$/);
      if (!range || !cells[i + 1]) continue;
      const from = Number(range[1]);
      const to = Number(range[2] ?? range[1]);
      for (let n = from; n <= to; n += 1) map.set(n, cells[i + 1]);
    }
  }
  return map;
}

function splitSections(lines) {
  const sections = [];
  let current = { title: null, lines: [] };
  for (const line of lines) {
    const h2 = heading(line, 2);
    if (h2 !== null) {
      sections.push(current);
      current = { title: h2, lines: [] };
    } else {
      current.lines.push(line);
    }
  }
  sections.push(current);
  return sections;
}

function splitItems(lines) {
  const items = [];
  let current = null;
  for (const line of lines) {
    const h3 = heading(line, 3);
    if (h3 !== null) {
      current = { title: h3, lines: [] };
      items.push(current);
    } else if (current) {
      current.lines.push(line);
    }
  }
  return items;
}

function buildQuestion(item, group, mapping) {
  const num = Number.parseInt(item.title, 10);
  const solutionAt = item.lines.findIndex((l) => heading(l, 4) !== null);
  const bodyLines = solutionAt === -1 ? item.lines : item.lines.slice(0, solutionAt);
  const keyPointLine = bodyLines.find((l) => KEY_POINT_LINE.test(l.trim()));
  const keyPoint = keyPointLine ? keyPointLine.trim().match(KEY_POINT_LINE)[1].trim() : null;
  const body = joinBlock(bodyLines.filter((l) => !PENDING_LINE.test(l) && l !== keyPointLine));

  if (solutionAt === -1) {
    return {
      num, group, keyPoint, bodyMd: rewriteConceptLinks(body), solutionMd: null,
      solutionLabel: null, status: 'pending', source: mapping.get(num) ?? null,
    };
  }

  const label = heading(item.lines[solutionAt], 4);
  const solution = rewriteConceptLinks(joinBlock(item.lines.slice(solutionAt + 1)));
  const partial = PARTIAL_MARK.test(label) || /尚未討論/.test(solution);
  return {
    num, group, keyPoint, bodyMd: rewriteConceptLinks(body), solutionMd: solution,
    solutionLabel: label, status: partial ? 'partial' : 'solved',
    source: mapping.get(num) ?? null,
  };
}

export function parseDocument(markdown) {
  const lines = markdown
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .filter((l) => l.trim() !== '---');

  const [preamble, ...sections] = splitSections(lines);
  const titleLine = preamble.lines.find((l) => heading(l, 1) !== null);
  const title = titleLine ? heading(titleLine, 1) : '';
  const intro = joinBlock(preamble.lines.filter((l) => l !== titleLine));

  const mappingSection = sections.find((s) => s.title === MAPPING_HEADING);
  const mapping = parseMappingTable(
    (mappingSection?.lines ?? []).filter((l) => /^\|\s*\d/.test(l)),
  );

  const concepts = [];
  const questions = [];
  for (const section of sections) {
    if (section.title === TOC_HEADING || section.title === MAPPING_HEADING) continue;
    const items = splitItems(section.lines);
    if (section.title === CONCEPT_HEADING) {
      for (const item of items) {
        const m = item.title.match(/^(\d+)\.\s*(.*)$/);
        concepts.push({
          id: `concept-${m ? m[1] : concepts.length + 1}`,
          title: m ? m[2] : item.title,
          md: rewriteConceptLinks(joinBlock(item.lines)),
        });
      }
      continue;
    }
    for (const item of items) {
      if (!/^\d+\./.test(item.title)) continue;
      questions.push(buildQuestion(item, section.title, mapping));
    }
  }

  return { title, intro, concepts, questions };
}
