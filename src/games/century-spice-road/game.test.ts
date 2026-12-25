import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("금화 3점, 은화 1점, 노란색이 아닌 큐브 1점", () => {
  expect(play(game, 2, { main: { 가영: { cards: "12+9", gold: 2, silver: 3, cubes: 4 } } }).totals["가영"]).toBe(34);
});
