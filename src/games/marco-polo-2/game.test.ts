import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("계약서가 가장 많은 사람들은 8점, 두 번째는 4점", () => {
  const { totals } = play(game, 4, { main: { 가영: { contracts: "5" }, 나영: { contracts: "5" }, 다영: { contracts: "3" }, 라영: { contracts: "1" } } });
  expect(totals).toEqual({ 가영: 8, 나영: 8, 다영: 4, 라영: 0 });
});

it("둘이 하면 두 번째 점수가 없고, 상품 2개와 주화 10닢마다 1점", () => {
  const { totals } = play(game, 2, { main: { 가영: { board: "40", contracts: "4" }, 나영: { board: "40", contracts: "3", goods: "7", coins: "29", goals: "5", crests: "6" } } });
  expect(totals).toEqual({ 가영: 48, 나영: 56 });
});
