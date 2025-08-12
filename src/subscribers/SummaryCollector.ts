import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";
import { RenderContext } from "../interfaces/RenderContext";

export class SummaryCollector implements RenderEventSubscriber {
  private sections = 0;
  private paragraphs = 0;
  private lists = 0;

  update(context: RenderContext): void {
    if (context.type === "Section") this.sections++;
    if (context.type === "Paragraph") this.paragraphs++;
    if (context.type === "List") this.lists++;

    // Print summary when the root section (level 1) is rendered
    if (context.type === "Section" && context.level === 1) {
      console.log(
        `[Summary] Rendered ${this.sections} sections, ${this.paragraphs} paragraphs, ${this.lists} lists`
      );
    }
  }
}
