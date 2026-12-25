import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("마을 두 개로 시작하고, 도시와 두 카드는 2점씩", () => {
  expect(play(game, 3).totals).toEqual({ 가영: 2, 나영: 2, 다영: 2 });
  const { totals, view } = play(game, 4, { main: { 가영: { settlements: 2, cities: 2, cards: 1, road: true, army: true }, 나영: { settlements: 5 } } });
  expect(totals).toMatchObject({ 가영: 11, 나영: 5 });
  expect(game.sheet.check!(view)!.text).toBe("가영 10점이 됐어요. 자기 차례면 이겨요");
});
