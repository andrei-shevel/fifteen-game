import { Container, Graphics, Text, TextStyle } from "pixi.js";
import {
  FONT_FAMILY,
  TILE_FILL,
  TILE_FILL_HOVER,
  TILE_RADIUS,
} from "../config/theme";
import { dpr, roundPx, tileFontSize } from "../utils/pixel";

export type TileView = {
  container: Container;
  bg: Graphics;
  label: Text;
  value: number;
};

export function createTile(value: number, tileSize: number): TileView {
  const container = new Container();
  container.eventMode = "static";
  container.cursor = "pointer";

  const bg = new Graphics();
  const label = new Text({
    text: String(value),
    resolution: dpr(),
    roundPixels: true,
    style: new TextStyle({
      fontFamily: FONT_FAMILY,
      fontSize: tileFontSize(tileSize),
      fontWeight: "700",
      fill: 0xffffff,
    }),
  });
  label.anchor.set(0.5);
  label.position.set(roundPx(tileSize / 2), roundPx(tileSize / 2));

  container.addChild(bg, label);
  return { container, bg, label, value };
}

export function drawTile(
  tile: TileView,
  tileSize: number,
  hovered: boolean,
): void {
  tile.bg.clear();
  tile.bg.roundRect(0, 0, tileSize, tileSize, TILE_RADIUS);
  tile.bg.fill(hovered ? TILE_FILL_HOVER : TILE_FILL);
}

export function layoutTileLabel(tile: TileView, tileSize: number): void {
  const half = roundPx(tileSize / 2);
  const fontSize = tileFontSize(tileSize);
  tile.label.resolution = dpr();
  tile.label.style.fontSize = fontSize;
  tile.label.position.set(half, half);
  tile.label.onViewUpdate();
}
