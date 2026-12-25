import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("룰북 예시: 1경기와 3경기를 이기고 벌점 5개면 −1점", () => {
  expect(play(game, 5, { main: { 가영: { g1: true, g3: true, penalty: 5 } } }).totals["가영"]).toBe(-1);
});

it("동점이면 4경기 벌점이 적은 쪽", () => {
  expect(play(game, 3, { main: { 가영: { g2: true, penalty: 1 }, 나영: { g1: true } } }).winners).toEqual(["나영"]);
});

it("여덟 명부터 앉은 차례대로 둘씩 한 팀, 홀수면 마지막은 혼자", () => {
  const nine = play(game, 9, { main: { 다영: { g3: true } } });
  expect(nine.view.units.map((unit) => unit.name)).toEqual(["가영, 나영", "다영, 라영", "마영, 바영", "사영, 아영", "자영"]);
  expect(nine.winners).toEqual(["다영", "라영"]);
  expect(play(game, 7).view.units).toHaveLength(7);
});
