import { Application, Container, Graphics } from "pixi.js";
import { APP_BACKGROUND, BOARD_BG } from "../config/theme";
import {
  computeBoardLayout,
  tilePosition,
  type BoardLayout,
} from "../layout/boardLayout";
import {
  Board,
  EMPTY,
  indexToRowCol,
  isSolved,
  moveInDirection,
  moveTile,
  shuffleBoard,
  type Direction,
} from "../puzzle";
import { createHud, layoutHud, setMoveCount } from "../ui/hud";
import { createSolvedOverlay } from "../ui/solvedOverlay";
import {
  createTile,
  drawTile,
  layoutTileLabel,
  type TileView,
} from "../ui/tileView";
import { dpr, roundPx } from "../utils/pixel";

function arrowToDirection(key: string): Direction | null {
  switch (key) {
    case "ArrowUp":
      return "up";
    case "ArrowDown":
      return "down";
    case "ArrowLeft":
      return "left";
    case "ArrowRight":
      return "right";
    default:
      return null;
  }
}

export class FifteenGame {
  private readonly app: Application;
  private readonly root: Container;
  private readonly boardFrame: Graphics;
  private readonly hud = createHud();
  private readonly solvedUi = createSolvedOverlay(() =>
    this.closeSolvedOverlay(),
  );
  private readonly tiles = new Map<number, TileView>();

  private board: Board = shuffleBoard();
  private moveCount = 0;
  private won = false;
  private layout: BoardLayout;

  constructor(
    private readonly canvasParent: HTMLElement,
    private readonly shuffleButton: HTMLButtonElement,
  ) {
    this.app = new Application();
    this.root = new Container();
    this.root.sortableChildren = true;
    this.boardFrame = new Graphics();
    this.layout = computeBoardLayout(0, 0);
  }

  async init(): Promise<void> {
    await this.app.init({
      background: APP_BACKGROUND,
      resizeTo: this.canvasParent,
      resolution: dpr(),
      autoDensity: true,
      antialias: true,
    });

    this.canvasParent.appendChild(this.app.canvas);
    this.app.stage.addChild(this.root);

    this.root.addChild(
      this.boardFrame,
      this.hud.header,
      this.hud.stats,
      this.hud.hint,
      this.solvedUi.overlay,
    );

    this.shuffleButton.addEventListener("click", () => this.newGame());
    window.addEventListener("keydown", this.onKeyDown);
    this.app.renderer.on("resize", () => this.onResize());
    window.addEventListener("resize", () => this.onResize());

    this.onResize();
    this.update();
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    if (e.key === "Escape" && this.solvedUi.isVisible()) {
      e.preventDefault();
      this.closeSolvedOverlay();
      return;
    }

    if (e.key === "r" || e.key === "R") {
      this.newGame();
      return;
    }

    const direction = arrowToDirection(e.key);
    if (!direction) return;

    e.preventDefault();
    this.applyBoardMove(moveInDirection(this.board, direction));
  };

  private applyBoardMove(next: Board | null): void {
    if (!next) return;
    this.board = next;
    if (!this.won) this.moveCount++;
    this.update();
  }

  private closeSolvedOverlay(): void {
    this.solvedUi.hide();
  }

  private newGame(): void {
    this.board = shuffleBoard();
    this.moveCount = 0;
    this.won = false;
    this.solvedUi.hide();
    this.update();
  }

  private syncTiles(): void {
    for (const [value, tile] of this.tiles) {
      if (!this.board.includes(value)) {
        tile.container.destroy();
        this.tiles.delete(value);
      }
    }

    for (let i = 0; i < this.board.length; i++) {
      const value = this.board[i]!;
      if (value === EMPTY) continue;

      const [row, col] = indexToRowCol(i);
      const pos = tilePosition(this.layout, row, col);

      let tile = this.tiles.get(value);
      if (!tile) {
        tile = createTile(value, this.layout.tileSize);
        tile.container.zIndex = 10;
        this.tiles.set(value, tile);
        this.root.addChild(tile.container);
        this.bindTileEvents(tile, value);
      }

      tile.container.position.set(pos.x, pos.y);
      tile.container.eventMode = "static";
      drawTile(tile, this.layout.tileSize, false);
    }
  }

  private bindTileEvents(tile: TileView, value: number): void {
    tile.container.on("pointerover", () => {
      drawTile(tile, this.layout.tileSize, true);
    });
    tile.container.on("pointerout", () => {
      drawTile(tile, this.layout.tileSize, false);
    });
    tile.container.on("pointertap", () => {
      const tileIndex = this.board.indexOf(value);
      this.applyBoardMove(moveTile(this.board, tileIndex));
    });
  }

  private drawBoardFrame(): void {
    this.boardFrame.clear();
    this.boardFrame.roundRect(
      this.layout.originX,
      this.layout.originY,
      this.layout.boardSize,
      this.layout.boardSize,
      16,
    );
    this.boardFrame.fill(BOARD_BG);
  }

  private layoutUi(): void {
    const { width, height } = this.app.screen;
    this.layout = computeBoardLayout(width, height);
    this.drawBoardFrame();

    const centerX = roundPx(width / 2);
    layoutHud(this.hud, centerX);
    this.solvedUi.layout(width, height, this.moveCount);

    for (const tile of this.tiles.values()) {
      layoutTileLabel(tile, this.layout.tileSize);
    }

    this.syncTiles();
  }

  private update(): void {
    setMoveCount(this.hud, this.moveCount);
    this.syncTiles();

    if (!this.won && isSolved(this.board)) {
      this.won = true;
      this.solvedUi.layout(
        this.app.screen.width,
        this.app.screen.height,
        this.moveCount,
      );
      this.solvedUi.show();
    }
  }

  private onResize(): void {
    this.app.renderer.resolution = dpr();
    this.layoutUi();
  }
}
