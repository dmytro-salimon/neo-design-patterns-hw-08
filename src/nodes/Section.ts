import { DocNode } from "../interfaces/DocNode";
import { DocRenderer } from "../interfaces/DocRenderer";
import { RenderEventPublisher } from "../RenderEventPublisher";
import { RenderContext } from "../interfaces/RenderContext";

export class Section implements DocNode {
  constructor(
    private title: string,
    private renderer: DocRenderer,
    private children: DocNode[] = [],
    private level: number = 1
  ) {}

  add(child: DocNode): void {
    this.children.push(child);
  }

  render(): string {
    const start = Date.now();

    const header = this.renderer.renderHeader(this.level, this.title);
    const childrenRendered = this.children.map((c) => c.render()).join("");
    const result = header + childrenRendered;

    const end = Date.now();

    const context: RenderContext = {
      type: "Section",
      content: this.title,
      level: this.level,
      renderTime: end - start,
    };

    RenderEventPublisher.notify(context);
    return result;
  }
}
