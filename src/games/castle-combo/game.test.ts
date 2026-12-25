import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("룰북 예시: 아홉 장에 열쇠 11개면 75점", () => {
  expect(play(game, 2, { main: { 가영: { cards: "9+12+11+9+4+5+6+0+8", keys: "11" } } }).totals["가영"]).toBe(75);
});
