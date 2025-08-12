import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";
import { RenderContext } from "../interfaces/RenderContext";

export class PerformanceSubscriber implements RenderEventSubscriber {
  private total = 0;

  update(context: RenderContext): void {
    if (typeof context.renderTime === "number") {
      this.total += context.renderTime;
    }

    // When root section is done, print total time
    if (context.type === "Section" && context.level === 1) {
      console.log(`[Performance] Total render time: ${this.total}ms`);
    }
  }
}
