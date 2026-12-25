import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("룰북 예시: 38 + 5 + 5 + 3 + 5 + 3 + 6 − 1 = 64점", () => {
  const { totals } = play(game, 3, { main: { 가영: { tr: "38", awards: { first: 1 }, milestones: 1, greenery: "3", cities: "5", cards: "3+6-1" } } });
  expect(totals["가영"]).toBe(64);
});

it("기업상 2위는 2점이고, 동점이면 메가크레딧을 물어본다", () => {
  const { totals, ask } = play(game, 3, { main: { 가영: { tr: "20", awards: { first: 1, second: 2 } }, 나영: { tr: "29" } } });
  expect(totals).toEqual({ 가영: 29, 나영: 29, 다영: 0 });
  expect(ask).toBe("메가크레딧이 많은 쪽");
});
