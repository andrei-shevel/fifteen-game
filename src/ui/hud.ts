import { Text, TextStyle } from "pixi.js";
import { ACCENT, FONT_FAMILY } from "../config/theme";
import { dpr } from "../utils/pixel";

export type Hud = {
  header: Text;
  stats: Text;
  hint: Text;
};

export function createHud(): Hud {
  const textBase = {
    resolution: dpr(),
    roundPixels: true as const,
  };

  const header = new Text({
    text: "15 Puzzle",
    ...textBase,
    style: new TextStyle({
      fontFamily: FONT_FAMILY,
      fontSize: 28,
      fontWeight: "700",
      fill: ACCENT,
    }),
  });
  header.anchor.set(0.5, 0);
  header.zIndex = 50;

  const stats = new Text({
    text: "Moves: 0",
    ...textBase,
    style: new TextStyle({
      fontFamily: FONT_FAMILY,
      fontSize: 16,
      fill: 0x94a3b8,
    }),
  });
  stats.anchor.set(0.5, 0);
  stats.zIndex = 50;

  const hint = new Text({
    text: "Tap a tile or use arrow keys",
    ...textBase,
    style: new TextStyle({
      fontFamily: FONT_FAMILY,
      fontSize: 14,
      fill: 0x64748b,
    }),
  });
  hint.anchor.set(0.5, 0);
  hint.zIndex = 50;

  return { header, stats, hint };
}

export function layoutHud(hud: Hud, centerX: number): void {
  hud.header.position.set(centerX, 16);
  hud.stats.position.set(centerX, 52);
  hud.hint.position.set(centerX, 76);
}

export function setMoveCount(hud: Hud, count: number): void {
  hud.stats.text = `Moves: ${count}`;
}
