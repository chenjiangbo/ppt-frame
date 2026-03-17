import { buildExportDocument } from '../../../../lib/export/build-export-document';
import { buildMarkdownDocument } from '../../../../lib/export/markdown';

function createFilename(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/gi, '-')
    .replace(/^-+|-+$/g, '') || 'presentation';
}

export async function GET() {
  const document = buildExportDocument();
  const markdown = buildMarkdownDocument(document);
  const filename = `${createFilename(document.title)}.md`;

  return new Response(markdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`,
    },
  });
}
