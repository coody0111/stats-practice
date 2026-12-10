"""把老師給的練習題 .docx 轉成 website.md 的題目格式。

用法：
    python scripts/docx_to_md.py 統計練習題6.docx > new.md

會做的事：
- 「24.」這種單獨一行的題號轉成「### 24.」
- 「(1) ...」轉成有序清單「1. ...」
- Word 表格轉成 Markdown 表格
- 圖片存到 images/，並在題目中插入圖片連結
- 每題結尾加上「> 解答：尚未討論」

輸出只是草稿：數學符號（例如 α、μ）要不要改成 LaTeX、
單欄的資料表要不要改成一行數列，請轉完後人工看一遍。
"""
import re
import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
M = '{http://schemas.openxmlformats.org/officeDocument/2006/math}'
A = '{http://schemas.openxmlformats.org/drawingml/2006/main}'
R = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}'
REL = '{http://schemas.openxmlformats.org/package/2006/relationships}'

QUESTION_RE = re.compile(r'^(\d+)\.\s*$')
SUBPART_RE = re.compile(r'^[（(](\d+)[)）]\s*(.*)$')
NO_ANSWER = '> 解答：尚未討論'


def run_text(el):
    parts = []
    for n in el.iter():
        if n.tag in (W + 't', M + 't') and n.text:
            parts.append(n.text)
        elif n.tag == W + 'tab':
            parts.append(' ')
        elif n.tag == W + 'br':
            parts.append('\n')
    return ''.join(parts).strip()


def image_targets(el):
    return [b.get(R + 'embed') for b in el.iter(A + 'blip') if b.get(R + 'embed')]


def table_to_md(tbl):
    rows = [[run_text(tc).replace('|', '\\|') for tc in tr.iter(W + 'tc')]
            for tr in tbl.iter(W + 'tr')]
    rows = [r for r in rows if any(r)]
    if not rows:
        return []
    width = max(len(r) for r in rows)
    rows = [r + [''] * (width - len(r)) for r in rows]
    lines = ['| ' + ' | '.join(rows[0]) + ' |', '|' + '---|' * width]
    lines += ['| ' + ' | '.join(r) + ' |' for r in rows[1:]]
    return lines


class Converter:
    def __init__(self, docx_path, image_dir, image_url_prefix):
        self.zip = zipfile.ZipFile(docx_path)
        self.image_dir = Path(image_dir)
        self.image_url_prefix = image_url_prefix
        self.rels = self._load_rels()
        self.lines = []
        self.current_q = None
        self.image_count = 0

    def _load_rels(self):
        root = ET.fromstring(self.zip.read('word/_rels/document.xml.rels'))
        return {r.get('Id'): r.get('Target') for r in root.iter(REL + 'Relationship')}

    def _save_image(self, rel_id):
        target = self.rels.get(rel_id)
        if not target:
            raise ValueError(f'找不到圖片關聯 {rel_id}')
        self.image_count += 1
        suffix = Path(target).suffix or '.png'
        name = f'q{self.current_q or "x"}-{self.image_count}{suffix}'
        self.image_dir.mkdir(parents=True, exist_ok=True)
        (self.image_dir / name).write_bytes(self.zip.read('word/' + target))
        return f'![第 {self.current_q} 題附圖]({self.image_url_prefix}{name})'

    def _close_question(self):
        if self.current_q is not None:
            self.lines += ['', NO_ANSWER, '']

    def _paragraph(self, p):
        text = run_text(p)
        q = QUESTION_RE.match(text)
        if q:
            self._close_question()
            self.current_q = q.group(1)
            self.image_count = 0
            self.lines += [f'### {self.current_q}.', '']
            return
        sub = SUBPART_RE.match(text)
        if sub:
            self.lines.append(f'{sub.group(1)}. {sub.group(2)}')
        elif text:
            self.lines += [text, '']
        for rel_id in image_targets(p):
            self.lines += [self._save_image(rel_id), '']

    def convert(self):
        body = ET.fromstring(self.zip.read('word/document.xml')).find(W + 'body')
        for child in body:
            if child.tag == W + 'p':
                self._paragraph(child)
            elif child.tag == W + 'tbl':
                self.lines += [''] + table_to_md(child) + ['']
        self._close_question()
        return re.sub(r'\n{3,}', '\n\n', '\n'.join(self.lines)).strip() + '\n'


def main(argv):
    if len(argv) < 2:
        sys.exit('用法：python scripts/docx_to_md.py 檔案.docx [圖片資料夾]')
    docx = Path(argv[1])
    if not docx.is_file():
        sys.exit(f'找不到檔案：{docx}')
    image_dir = argv[2] if len(argv) > 2 else Path(__file__).resolve().parent.parent / 'images'
    sys.stdout.reconfigure(encoding='utf-8')
    print(Converter(docx, image_dir, 'images/').convert(), end='')


if __name__ == '__main__':
    main(sys.argv)
