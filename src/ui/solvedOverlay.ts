import { Container, Graphics, Text, TextStyle } from "pixi.js";
import { FONT_FAMILY, PANEL_BG, PANEL_BORDER } from "../config/theme";
import { dpr } from "../utils/pixel";
import { createPixiButton } from "./pixiButton";

export type SolvedOverlay = {
  overlay: Container;
  layout: (screenWidth: number, screenHeight: number, moves: number) => void;
  show: () => void;
  hide: () => void;
  isVisible: () => boolean;
};

const PANEL_W = 300;
const PANEL_H = 280;

export function createSolvedOverlay(onClose: () => void): SolvedOverlay {
  const overlay = new Container();
  overlay.visible = false;
  overlay.zIndex = 200;

  const backdrop = new Graphics();
  backdrop.eventMode = "static";
  backdrop.cursor = "default";
  backdrop.on("pointertap", onClose);

  const panel = new Container();
  panel.eventMode = "static";

  const panelBg = new Graphics();
  const badge = new Graphics();

  const textDefaults = { resolution: dpr(), roundPixels: true as const };

  const title = new Text({
    text: "Puzzle solved!",
    ...textDefaults,
    style: new TextStyle({
      fontFamily: FONT_FAMILY,
      fontSize: 26,
      fontWeight: "700",
      fill: 0xf8fafc,
    }),
  });
  title.anchor.set(0.5, 0);

  const movesLine = new Text({
    text: "",
    ...textDefaults,
    style: new TextStyle({
      fontFamily: FONT_FAMILY,
      fontSize: 18,
      fill: 0x94a3b8,
    }),
  });
  movesLine.anchor.set(0.5, 0);

  const praise = new Text({
    text: "Nice work — every tile is in place.",
    ...textDefaults,
    style: new TextStyle({
      fontFamily: FONT_FAMILY,
      fontSize: 14,
      fill: 0x64748b,
      align: "center",
      wordWrap: true,
      wordWrapWidth: 260,
    }),
  });
  praise.anchor.set(0.5, 0);

  const closeBtn = createPixiButton("Close", 180, 48, onClose);

  panel.addChild(panelBg, badge, title, movesLine, praise, closeBtn.container);
  overlay.addChild(backdrop, panel);

  function layout(screenWidth: number, screenHeight: number, moves: number) {
    backdrop.clear();
    backdrop.rect(0, 0, screenWidth, screenHeight);
    backdrop.fill({ color: 0x020617, alpha: 0.72 });

    movesLine.text = `Completed in ${moves} move${moves === 1 ? "" : "s"}`;

    panel.position.set(
      (screenWidth - PANEL_W) / 2,
      (screenHeight - PANEL_H) / 2,
    );

    panelBg.clear();
    panelBg.roundRect(0, 0, PANEL_W, PANEL_H, 18);
    panelBg.fill(PANEL_BG);
    panelBg.stroke({ width: 2, color: PANEL_BORDER, alpha: 0.5 });

    badge.clear();
    const badgeX = PANEL_W / 2;
    const badgeY = 52;
    badge.circle(badgeX, badgeY, 28);
    badge.fill(0x14532d);
    badge.moveTo(badgeX - 14, badgeY + 2);
    badge.lineTo(badgeX - 4, badgeY + 14);
    badge.lineTo(badgeX + 16, badgeY - 12);
    badge.stroke({ width: 4, color: 0x4ade80, cap: "round", join: "round" });

    title.position.set(PANEL_W / 2, 96);
    movesLine.position.set(PANEL_W / 2, 136);
    praise.position.set(PANEL_W / 2, 168);
    closeBtn.container.position.set((PANEL_W - closeBtn.width) / 2, 212);
  }

  return {
    overlay,
    layout,
    show: () => {
      overlay.visible = true;
    },
    hide: () => {
      overlay.visible = false;
    },
    isVisible: () => overlay.visible,
  };
}
