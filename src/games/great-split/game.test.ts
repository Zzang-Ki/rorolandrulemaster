import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("룰북 예시: 고서 10 + 보석 18 + 계약 59 + 게임 중 16 = 103점", () => {
  const { totals, breakdown } = play(game, 2, { main: { 가영: { track: "16", tomes: "10", gems: "9", contracts: "8*4+2*0+6*1+2*0+7*3" } } });
  expect(breakdown.find((one) => one.label === "계약")!.values["가영"]).toBe(59);
  expect(totals["가영"]).toBe(103);
});
