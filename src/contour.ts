// One stroke through both valleys of the W, in a 1000 × 320 viewBox.
export const strands = Array.from({ length: 52 }, (_, i) => {
  const t = i / 51,
    s = t - 0.5,
    b = Math.sin(Math.PI * t);
  return {
    s,
    b,
    a: 152 + 155 * s,
    l: 124 + 320 * s - 52 * b,
    m: 282 - 260 * s + 45 * b,
    c: 247 - 63 * s,
    n: 198 + 145 * s - 24 * b,
    d: 248 + 52 * s,
    r: 145 - 268 * s + 34 * b,
    z: 67 - 86 * s,
  };
});
export function curve({ a, l, m, c, n, d, r, z }: (typeof strands)[number]) {
  return [
    "M-45",
    a,
    "C120",
    l,
    164,
    m,
    338,
    c,
    "S513",
    n,
    654,
    d,
    "S910",
    r,
    1030,
    z,
  ]
    .map((v) => (typeof v === "number" ? v.toFixed(1) : v))
    .join(" ");
}
