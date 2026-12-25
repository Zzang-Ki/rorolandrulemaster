import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("룰북 예시의 보너스 타일 3 + 9 + 6 = 18점에 탐험 타일은 하나에 3점", () => {
  const { breakdown, totals } = play(game, 3, { main: { 가영: { cards: "30", bonus: "3+9+6", explore: 2, cubes: 5 } } });
  expect(breakdown.find((one) => one.label === "보너스 타일")!.values["가영"]).toBe(18);
  expect(totals["가영"]).toBe(59);
});
