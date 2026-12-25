import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game, { prizes, values } from "./game";

it("많이 나온 세 화가가 30, 20, 10. 같으면 왼쪽 화가가 먼저다", () => {
  expect(prizes([5, 3, 4, 0, 1])).toEqual([30, 10, 20, 0, 0]);
  expect(prizes([2, 5, 2, 2, 0])).toEqual([20, 30, 10, 0, 0]);
  expect(prizes([0, 0, 0, 4, 0])).toEqual([0, 0, 0, 30, 0]);
});

it("그림값은 지난 시즌 상금까지 더하지만, 이번에 3위 안에 못 들면 0이다", () => {
  expect(values([[5, 3, 4, 0, 1], [5, 0, 1, 4, 3]])).toEqual([60, 0, 0, 20, 10]);
});

it("끝나면 돈이 많은 사람이 이긴다", () => {
  expect(play(game, 3, { rounds: [{ shared: { a0: 5 } }], main: { 가영: { money: "310" }, 나영: { money: "285" } } }).winners).toEqual(["가영"]);
});
