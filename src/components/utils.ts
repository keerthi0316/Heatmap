// utilities: color interpolation and helpers
export function clamp(v: number, a = 0, b = 1) {
  return Math.max(a, Math.min(b, v));
}

/**
 * Given a value between 0..max, returns an HSL string that maps
 * low => blue/cool, mid => yellow, high => red/warm.
 */
export function valueToColor(value: number, max = 100) {
  const t = clamp(value / max, 0, 1);
  // Map 0..1 to hue 220 (blue) -> 60 (yellow) -> 0 (red)
  // We'll do a two-step interpolation: blue->yellow->red
  if (t < 0.5) {
    const local = t / 0.5; // 0..1
    const hue = 220 + (60 - 220) * local; // 220->60
    const sat = 80;
    const light = 55 - 15 * local;
    return `hsl(${hue} ${sat}% ${light}%)`;
  } else {
    const local = (t - 0.5) / 0.5; // 0..1
    const hue = 60 + (0 - 60) * local; // 60->0
    const sat = 85;
    const light = 40 - 20 * local;
    return `hsl(${hue} ${sat}% ${light}%)`;
  }
}

export function makeEmptyGrid(n: number, initial = 0) {
  return Array.from({ length: n }, () => Array.from({ length: n }, () => initial));
}

export function cloneGrid(grid: number[][]) {
  return grid.map((row) => row.slice());
}
