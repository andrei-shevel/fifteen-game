import { Container, Graphics, Text, TextStyle } from "pixi.js";
import { FONT_FAMILY } from "../config/theme";
import { dpr, roundPx } from "../utils/pixel";

export type PixiButton = {
  container: Container;
  bg: Graphics;
  label: Text;
  width: number;
  height: number;
};

function drawPixiButton(
  btn: PixiButton,
  pressed: boolean,
  hovered: boolean,
): void {
  const fill = pressed ? 0x0ea5e9 : hovered ? 0x38bdf8 : 0x7dd3fc;
  btn.bg.clear();
  btn.bg.roundRect(0, 0, btn.width, btn.height, 10);
  btn.bg.fill(fill);
}

export function createPixiButton(
  text: string,
  width: number,
  height: number,
  onClick: () => void,
): PixiButton {
  const container = new Container();
  container.eventMode = "static";
  container.cursor = "pointer";

  const bg = new Graphics();
  const label = new Text({
    text,
    resolution: dpr(),
    roundPixels: true,
    style: new TextStyle({
      fontFamily: FONT_FAMILY,
      fontSize: 16,
      fontWeight: "700",
      fill: 0x0f172a,
    }),
  });
  label.anchor.set(0.5);

  container.addChild(bg, label);
  container.on("pointertap", onClick);

  const btn = { container, bg, label, width, height };
  const redraw = (pressed: boolean, hovered: boolean) =>
    drawPixiButton(btn, pressed, hovered);

  container.on("pointerover", () => redraw(false, true));
  container.on("pointerout", () => redraw(false, false));
  container.on("pointerdown", () => redraw(true, false));
  container.on("pointerup", () => redraw(false, true));
  container.on("pointerupoutside", () => redraw(false, false));

  redraw(false, false);
  label.position.set(roundPx(width / 2), roundPx(height / 2));
  return btn;
}
