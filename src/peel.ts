// The geometry of a paper corner peeling: a 45° fold line x + y = c, sweeping from bottom-right to top-left.
export type Point = [number, number];

// The part of a polygon on one side of the fold: below it (side 1) is still flat, beyond it (-1) has lifted.
export const cut = (polygon: Point[], c: number, side: 1 | -1): Point[] => polygon.flatMap((a, i) => {
  const b = polygon[(i + 1) % polygon.length];
  const [da, db] = [side * (c - a[0] - a[1]), side * (c - b[0] - b[1])];
  const out: Point[] = da >= 0 ? [a] : [];
  if (da >= 0 !== db >= 0) {
    const t = da / (da - db);
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
  }
  return out;
});

// The lifted part, folded back over the page: its mirror image in the fold line.
export const fold = (polygon: Point[], c: number): Point[] => polygon.map(([x, y]) => [c - y, c - x]);

export const css = (polygon: Point[]) =>
  polygon.length ? `polygon(${polygon.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(",")})` : "inset(100%)";
