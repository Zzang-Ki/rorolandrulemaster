import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("토큰 개수로 명성을 센다", () => {
  expect(play(game, 2, { main: { 가영: { fame: { v1: 4, v5: 2, v10: 3, v50: 1 } } } }).totals["가영"]).toBe(94);
});
