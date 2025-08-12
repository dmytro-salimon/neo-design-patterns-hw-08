import { BaseRenderer } from "./BaseRenderer";

export class MarkdownRenderer extends BaseRenderer {
  renderHeader(level: number, text: string): string {
    const hashes = "#".repeat(Math.max(1, Math.min(level, 6)));
    return `${hashes} ${text}\n\n`;
  }

  renderParagraph(text: string): string {
    return `${text}\n\n`;
  }

  renderList(items: string[]): string {
    return items.map((it) => `- ${it}`).join("\n") + "\n\n";
  }
}
