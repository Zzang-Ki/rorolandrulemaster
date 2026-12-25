import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game, { target } from "./game";

it("룰북 예시: 보호 16에 매력 72면 −4점, 보호 18에 매력 79면 9점", () => {
  const { totals, winners } = play(game, 2, { main: { 가영: { conservation: "16", appeal: "72" }, 나영: { conservation: "18", appeal: "79" } } });
  expect(totals).toEqual({ 가영: -4, 나영: 9 });
  expect(winners).toEqual(["나영"]);
});

it("보호 점수 칸 옆의 목표 숫자", () => {
  expect([1, 10, 15, 16, 18, 20].map(target)).toEqual([112, 94, 79, 76, 70, 64]);
});
