import { paint, type Frame } from "./paint";
let ctx: OffscreenCanvasRenderingContext2D | null;
self.onmessage = (event: MessageEvent<OffscreenCanvas | Frame>) => {
  if (event.data instanceof OffscreenCanvas) {
    ctx = event.data.getContext("2d");
    if (!ctx) throw Error("No worker canvas");
  } else if (ctx) {
    paint(ctx, event.data);
    self.postMessage(true);
  }
};
