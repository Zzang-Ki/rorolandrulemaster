import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("룰북 예시: 모두 더하면 80점", () => {
  const { totals } = play(game, 4, {
    main: { 가영: { animals: "2+4+2+3+10", grain: "9", vegetables: "4", rubies: "1", family: 4, empty: "3", pens: { small: 1, large: 1, ore: 1, ruby: 2 }, furnishings: "2+2+2+3+3", extra: "6", gold: "13" } },
  });
  expect(totals["가영"]).toBe(80);
});

it("항목마다 룰북 점수를 매긴다", () => {
  const { breakdown, totals } = play(game, 2, {
    main: { 가영: { animals: "21", missing: 1, grain: "9", vegetables: "4", rubies: "2", family: 5, empty: "3", pens: { small: 2, large: 1, ore: 1, ruby: 1 }, furnishings: "12", extra: "6", gold: "11", begging: "1" } },
  });
  const row = Object.fromEntries(breakdown.map((one) => [one.label, one.values["가영"]]));
  expect(row).toEqual({ "가축과 개": 21, "없는 가축": -2, 곡식: 5, 채소: 4, 루비: 2, "가족 말": 5, 빈칸: -3, "우리와 광산": 15, 설비: 12, "추가 점수": 6, 금화: 11, "구걸 토큰": -3 });
  expect(totals["가영"]).toBe(73);
});

it("동점이면 함께 이긴다", () => {
  expect(play(game, 7, { main: { 가영: { gold: "5" }, 사영: { gold: "5" } } }).winners).toEqual(["가영", "사영"]);
});
