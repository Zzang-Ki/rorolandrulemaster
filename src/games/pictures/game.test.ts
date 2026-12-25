import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("룰북 예시: 두 장을 맞히고 세 명이 내 사진을 맞히면 5점", () => {
  const { totals } = play(game, 5, { rounds: [{ 가영: { by: ["나영", "다영", "라영"] }, 나영: { by: ["가영"] }, 다영: { by: ["가영"] } }] });
  expect(totals).toEqual({ 가영: 5, 나영: 2, 다영: 2, 라영: 1, 마영: 0 });
});
