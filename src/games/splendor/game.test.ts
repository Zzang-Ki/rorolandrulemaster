import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("카드 점수에 귀족 한 장마다 3점, 동점이면 카드가 적은 쪽을 물어본다", () => {
  const main = { 가영: { cards: "3+4+5", nobles: 1 }, 나영: { cards: "15" } };
  expect(play(game, 2, { main }).totals).toEqual({ 가영: 15, 나영: 15 });
  expect(play(game, 2, { main }).ask).toBe("개발 카드를 적게 산 쪽");
  expect(play(game, 2, { main, tie: "가영" }).ranks).toEqual({ 가영: 1, 나영: 2 });
});
