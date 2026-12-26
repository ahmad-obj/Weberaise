import { strands } from "./contour";
export type Frame = {
  scroll: number;
  width: number;
  height: number;
  ratio: number;
  color: string;
  lineWidth: number;
  floor: number;
};
export function paint(
  pen: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
  state: Frame,
) {
  const { scroll, width, height, ratio, color, lineWidth, floor } = state;
  if (
    pen.canvas.width !== Math.round(width * ratio) ||
    pen.canvas.height !== Math.round(height * ratio)
  ) {
    pen.canvas.width = Math.round(width * ratio);
    pen.canvas.height = Math.round(height * ratio);
  }
  pen.setTransform(ratio, 0, 0, ratio, 0, 0);
  pen.lineWidth = lineWidth;
  pen.strokeStyle = color;
  const tension = scroll * scroll * (3 - 2 * scroll);
  const open = 1 - tension;
  const pulse = Math.sin(scroll * Math.PI);
  const drift = pulse * 72;
  const bound = (v: number) => Math.max(8, Math.min(300, v));
  const center = (v: number) => Math.min(295, Math.max(floor, v));
  // Side bleed lets the compositor move the drawing without exposing its edges.
  const w = width / 1060,
    h = height / 320;

  pen.clearRect(0, 0, width, height);
  pen.translate(30 * w, 0);
  pen.beginPath();
  for (const line of strands) {
    const { s } = line;
    // Different phases across the bundle carry a fold from left to right.
    const phase = scroll * 8 - s * 3.6;
    const wave = Math.sin(phase) * pulse,
      roll = Math.cos(phase) * pulse;
    const latch = (232 + tension * 24 + 12 * s) * tension;
    const a = open * (line.a + wave * 34) + latch;
    const l = open * (line.l + roll * 54) - pulse * 110 + latch;
    const m = open * (line.m - wave * 36) + pulse * 35 + latch;
    const c = open * (line.c + roll * 12) + latch;
    const n = open * (line.n + wave * 34) - pulse * 52 + latch;
    const d = open * (line.d - roll * 21) + latch;
    const r = open * (line.r + wave * 58) - pulse * 125 + latch;
    const z = open * (line.z - roll * 22) + latch;

    pen.moveTo(-45 * w, bound(a) * h);
    pen.bezierCurveTo(
      (120 + drift) * w,
      bound(l) * h,
      (164 + drift) * w,
      Math.min(329, m) * h,
      (338 + drift) * w,
      bound(c) * h,
    );
    pen.bezierCurveTo(
      (512 + drift) * w,
      center(2 * c - m) * h,
      (513 + drift) * w,
      center(n) * h,
      (654 + drift) * w,
      bound(d) * h,
    );
    pen.bezierCurveTo(
      (795 + drift) * w,
      Math.min(323, 2 * d - n) * h,
      (910 + drift) * w,
      bound(r) * h,
      1030 * w,
      bound(z) * h,
    );
  }
  pen.stroke();
}
