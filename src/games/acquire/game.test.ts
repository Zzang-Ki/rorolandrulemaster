import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game, { bonuses, price } from "./game";

it("룰북 예시: 임페리얼 다섯 칸의 주주 보너스", () => {
  const imperial = (...shares: number[]) => bonuses(5, 2, shares);
  expect(price(5, 2)).toBe(700);
  expect(imperial(3, 2, 0)).toEqual([7000, 5000, 0]);
  expect(imperial(3, 3, 1)).toEqual([6000, 6000, 3500]);
  expect(imperial(3, 2, 2, 1)).toEqual([7000, 4300, 4300, 0]);
  expect(imperial(4, 3, 1, 1)).toEqual([7000, 5000, 1800, 1800]);
});

it("혼자 가졌으면 최대와 3대 보너스를 함께, 셋 이상 최대면 셋을 더해 나눈다", () => {
  expect(bonuses(5, 2, [2, 0, 0])).toEqual([10500, 0, 0]);
  expect(bonuses(5, 2, [2, 2, 2, 1])).toEqual([5200, 5200, 5200, 0]);
  expect(bonuses(1, 2, [2, 0])).toEqual([0, 0]);
});

it("체인 크기에 따라 주식 값이 오른다", () => {
  expect([2, 3, 4, 5, 6, 10, 11, 21, 31, 41].map((size) => price(size, 0))).toEqual([200, 300, 400, 500, 600, 600, 700, 800, 900, 1000]);
  expect(price(41, 2)).toBe(1200);
});

it("현금에 보너스와 주식 판 돈을 더한다. 클래식 모드와 둘이 할 때는 보너스를 직접 적는다", () => {
  const shared = { "imperial:common": "5" };
  const main = { shared, 가영: { cash: "2000", imperial: "3" }, 나영: { cash: "4000", imperial: "2" }, 다영: { cash: "6000" } };
  expect(play(game, 3, { main }).totals).toEqual({ 가영: 2000 + 7000 + 2100, 나영: 4000 + 5000 + 1400, 다영: 6000 });
  expect(play(game, 2, { main: { shared, 가영: { cash: "2000", imperial: "3", bonus: "7000" } } }).totals["가영"]).toBe(11100);
});
