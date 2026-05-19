export const dpr = (): number => window.devicePixelRatio || 1;

export function roundPx(n: number): number {
  return Math.round(n);
}

export function tileFontSize(tileSize: number): number {
  return Math.max(14, Math.round(tileSize * 0.42));
}
