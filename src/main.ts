import { FifteenGame } from "./game/FifteenGame";

(async () => {
  const canvasParent = document.getElementById("app");

  if (!canvasParent) {
    throw new Error("Missing #app");
  }

  const game = new FifteenGame(canvasParent);
  await game.init();
})();
