import { RenderEventSubscriber } from "./interfaces/RenderEventSubscriber";
import { RenderContext } from "./interfaces/RenderContext";

export class RenderEventPublisher {
  private static subscribers = new Set<RenderEventSubscriber>();

  static subscribe(subscriber: RenderEventSubscriber): void {
    RenderEventPublisher.subscribers.add(subscriber);
  }

  static unsubscribe(subscriber: RenderEventSubscriber): void {
    RenderEventPublisher.subscribers.delete(subscriber);
  }

  static notify(context: RenderContext): void {
    for (const sub of RenderEventPublisher.subscribers) {
      try {
        sub.update(context);
      } catch (err) {
        // isolate subscriber errors
        // eslint-disable-next-line no-console
        console.error("Subscriber error:", err);
      }
    }
  }
}
