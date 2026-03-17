import type { ExportDocument } from './build-export-document';

function escapeMarkdown(value: string) {
  return value.replace(/\\/g, '\\\\');
}

function line(text = '') {
  return `${text}\n`;
}

function sectionBreak(lines: string[]) {
  if (lines[lines.length - 1] !== '\n') {
    lines.push('\n');
  }
}

export function buildMarkdownDocument(document: ExportDocument) {
  const lines: string[] = [];

  lines.push(line(`# ${escapeMarkdown(document.title)}`));
  lines.push(line());
  lines.push(line('## 目录'));
  lines.push(line());

  for (const chapter of document.chapters) {
    lines.push(line(`- ${escapeMarkdown(chapter.title)}`));
    for (const section of chapter.sections) {
      lines.push(line(`  - ${escapeMarkdown(section.title)}`));
      for (const slide of section.slides) {
        lines.push(line(`    - ${escapeMarkdown(`${slide.code} ${slide.title}`)}`));
      }
    }
  }

  lines.push(line());

  for (const chapter of document.chapters) {
    lines.push(line(`## ${escapeMarkdown(chapter.title)}`));
    lines.push(line());

    for (const section of chapter.sections) {
      lines.push(line(`### ${escapeMarkdown(section.title)}`));
      lines.push(line());

      for (const slide of section.slides) {
        lines.push(line(`#### ${escapeMarkdown(`${slide.code} ${slide.title}`)}`));
        lines.push(line());
        lines.push(line(`- 页面标题：${escapeMarkdown(slide.slideTitle)}`));
        if (slide.subtitle) {
          lines.push(line(`- 副标题：${escapeMarkdown(slide.subtitle)}`));
        }
        lines.push(line(`- 页面位置：${escapeMarkdown(slide.pagePosition)}`));
        lines.push(line(`- 页码：${escapeMarkdown(slide.currentPage)}`));
        lines.push(line(`- 布局：${escapeMarkdown(slide.layout)}`));
        lines.push(line(`- 视觉类型：${escapeMarkdown(slide.visual.type)}`));
        lines.push(line('- 要点：'));
        for (const point of slide.points) {
          lines.push(line(`  - ${escapeMarkdown(point.title)}：${escapeMarkdown(point.body)}`));
        }
        if (slide.bottomNote) {
          lines.push(line(`- 备注：${escapeMarkdown(slide.bottomNote)}`));
        }
        lines.push(line());
      }
    }
  }

  sectionBreak(lines);
  return lines.join('');
}
