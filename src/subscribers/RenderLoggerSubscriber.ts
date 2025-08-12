import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";
import { RenderContext } from "../interfaces/RenderContext";

export class RenderLoggerSubscriber implements RenderEventSubscriber {
  update(context: RenderContext): void {
    switch (context.type) {
      case "Paragraph": {
        const chars = context.content ? context.content.length : 0;
        console.log(`[Log] Rendered Paragraph (${chars} chars)`);
        break;
      }
      case "List": {
        const items = context.items ? context.items.length : 0;
        console.log(`[Log] Rendered List (${items} items)`);
        break;
      }
      case "Section": {
        const lvl = context.level ?? 1;
        console.log(
          `[Log] Rendered Section ("${context.content}", level ${lvl})`
        );
        break;
      }
    }
  }
}
