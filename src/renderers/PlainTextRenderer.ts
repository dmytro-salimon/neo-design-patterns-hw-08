import { BaseRenderer } from "./BaseRenderer";

export class PlainTextRenderer extends BaseRenderer {
  renderHeader(level: number, text: string): string {
    // simple underline style for headers
    const underline =
      level === 1 ? "=".repeat(text.length) : "-".repeat(text.length);
    return `${text}\n${underline}\n\n`;
  }

  renderParagraph(text: string): string {
    return `${text}\n\n`;
  }

  renderList(items: string[]): string {
    return items.map((it) => `- ${it}`).join("\n") + "\n\n";
  }
}
