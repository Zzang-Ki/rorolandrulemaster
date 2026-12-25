import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game, { loot } from "./game";

it("금을 찾으면 적은 만큼, 못 찾으면 사보타지 수에 따라 받는다", () => {
  expect([0, 1, 2, 3, 4].map(loot)).toEqual([0, 4, 3, 3, 2]);
  const { totals, winners } = play(game, 5, {
    rounds: [
      { shared: { end: "gold" }, 가영: { gold: 3 }, 나영: { gold: 1 } },
      { shared: { end: "fail", saboteurs: ["나영", "다영"] } },
      { shared: { end: "fail", saboteurs: ["라영"] } },
    ],
  });
  expect(totals).toEqual({ 가영: 3, 나영: 4, 다영: 3, 라영: 4, 마영: 0 });
  expect(winners).toEqual(["나영", "라영"]);
});
