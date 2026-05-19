import {
  BOARD_PADDING,
  GAP,
  HUD_HEIGHT,
  MAX_BOARD_SIZE,
  SHUFFLE_AREA_HEIGHT,
} from "../config/theme";
import { roundPx } from "../utils/pixel";
import { GRID_SIZE } from "../puzzle";

export type BoardLayout = {
  tileSize: number;
  boardSize: number;
  originX: number;
  originY: number;
};

export function computeBoardLayout(
  screenWidth: number,
  screenHeight: number,
): BoardLayout {
  const usableHeight = Math.max(
    0,
    screenHeight - HUD_HEIGHT - SHUFFLE_AREA_HEIGHT,
  );
  const maxBoard = Math.min(
    screenWidth * 0.95,
    usableHeight * 0.95,
    MAX_BOARD_SIZE,
  );
  const tileSize = Math.floor(
    (maxBoard - BOARD_PADDING * 2 - GAP * (GRID_SIZE - 1)) / GRID_SIZE,
  );
  const boardSize =
    tileSize * GRID_SIZE + GAP * (GRID_SIZE - 1) + BOARD_PADDING * 2;
  return {
    tileSize,
    boardSize,
    originX: roundPx((screenWidth - boardSize) / 2),
    originY: HUD_HEIGHT + roundPx((usableHeight - boardSize) / 2),
  };
}

export function tilePosition(
  layout: BoardLayout,
  row: number,
  col: number,
): { x: number; y: number } {
  const x = roundPx(
    layout.originX + BOARD_PADDING + col * (layout.tileSize + GAP),
  );
  const y = roundPx(
    layout.originY + BOARD_PADDING + row * (layout.tileSize + GAP),
  );
  return { x, y };
}
