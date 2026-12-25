import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game, { science } from "./game";

it("룰북 예시: 초록 카드 3·2·1개면 21점, 모두 더하면 55점", () => {
  expect(science([3, 2, 1])).toBe(21);
  const { totals } = play(game, 3, { main: { 가영: { wonder: "10", coins: "9", military: "6", blue: "9", yellow: "2", green: { a: 3, b: 2, c: 1 }, purple: "4" }, 나영: { military: "-3", coins: "2" } } });
  expect(totals).toEqual({ 가영: 55, 나영: -3, 다영: 0 });
});

it("동점이면 돈이 많은 쪽, 돈도 같으면 함께 이긴다", () => {
  const rich = play(game, 3, { main: { 가영: { blue: "20", coins: "4" }, 나영: { blue: "20", coins: "5" } } });
  expect(rich.winners).toEqual(["나영"]);
  expect(rich.ranks).toEqual({ 나영: 1, 가영: 2, 다영: 3 });
  expect(rich.note).toBe("동점이라 돈이 많은 쪽이 이겼어요");
  const same = play(game, 3, { main: { 가영: { blue: "20", coins: "4" }, 나영: { blue: "20", coins: "4" } } });
  expect(same.winners).toEqual(["가영", "나영"]);
  expect(same.note).toBe("동점이라 함께 이겼어요");
});
