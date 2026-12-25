import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("2점과 1점 토큰을 세고, 2점 토큰은 12개까지", () => {
  const some = play(game, 4, { main: { 가영: { two: 3, one: 2 }, 나영: { two: 9 } } });
  expect(some.totals).toMatchObject({ 가영: 8, 나영: 18 });
  expect(game.sheet.check!(some.view)).toEqual({ text: "2점 토큰을 다 썼어요. 게임이 끝나요" });
  expect(game.sheet.check!(play(game, 4, { main: { 가영: { two: 7 }, 나영: { two: 6 } } }).view)?.stop).toBe(true);
});
