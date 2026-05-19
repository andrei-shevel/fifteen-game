import { FifteenGame } from "./game/FifteenGame";

(async () => {
  const canvasParent = document.getElementById("pixi-container");
  const shuffleButton = document.getElementById("shuffle-btn");

  if (!canvasParent || !(shuffleButton instanceof HTMLButtonElement)) {
    throw new Error("Missing #pixi-container or #shuffle-btn");
  }

  const game = new FifteenGame(canvasParent, shuffleButton);
  await game.init();
})();
