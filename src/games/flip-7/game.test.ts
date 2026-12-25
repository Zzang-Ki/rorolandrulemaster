import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

const cards = (...ids: string[]) => ({ cards: ids });
it("룰북 예시: 36점, ×2면 72점, +10이면 46점, 일곱 장이면 15점 더", () => {
  const base = ["n3", "n11", "n5", "n7", "n10"];
  const { totals } = play(game, 5, { rounds: [{ 가영: cards(...base), 나영: cards(...base, "x2"), 다영: cards(...base, "p10"), 라영: cards("n1", "n2", "n3", "n4", "n5", "n6", "n0"), 마영: cards(...base, "bust") }] });
  expect(totals).toEqual({ 가영: 36, 나영: 72, 다영: 46, 라영: 36, 마영: 0 });
});

it("×2는 숫자에만 붙고 더하기 카드는 나중이다", () => {
  expect(play(game, 3, { rounds: [{ 가영: cards("n10", "x2", "p4") }] }).totals["가영"]).toBe(24);
});

it("200점이 되면 그 라운드로 끝난다", () => {
  const round = { 가영: cards("n12", "n11", "n10", "n9", "x2") };
  expect(game.sheet.rounds!.over!(play(game, 3, { rounds: [round, round] }).view)).toBeNull();
  expect(game.sheet.rounds!.over!(play(game, 3, { rounds: [round, round, round] }).view)).toMatch(/200점/);
});
