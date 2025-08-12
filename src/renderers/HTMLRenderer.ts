import { BaseRenderer } from "./BaseRenderer";

export class HTMLRenderer extends BaseRenderer {
  renderHeader(level: number, text: string): string {
    const tag =
      level === 1 ? "h1" : level === 2 ? "h2" : `h${Math.min(level, 6)}`;
    return `<${tag}>${this.escape(text)}</${tag}>\n`;
  }

  renderParagraph(text: string): string {
    return `<p>${this.escape(text)}</p>\n`;
  }

  renderList(items: string[]): string {
    let out = "<ul>\n";
    for (const item of items) {
      out += `  <li>${this.escape(item)}</li>\n`;
    }
    out += "</ul>\n";
    return out;
  }

  wrapDocument(content: string): string {
    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Document</title>
</head>
<body>
${content}
</body>
</html>`;
  }
}
