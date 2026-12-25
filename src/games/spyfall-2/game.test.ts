import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

const round = (shared: Record<string, string | string[]>) => play(game, 5, { rounds: [{ shared }] }).totals;
it("스파이가 이기면 2점, 장소를 맞히거나 엉뚱한 사람이 지목되면 2점 더", () => {
  expect(round({ spies: ["가영"], how: "hidden" })).toEqual({ 가영: 2, 나영: 0, 다영: 0, 라영: 0, 마영: 0 });
  expect(round({ spies: ["가영", "나영"], how: "wrong" })).toMatchObject({ 가영: 4, 나영: 4, 다영: 0 });
  expect(round({ spies: ["가영", "나영"], how: "guess", guessed: ["나영"] })).toMatchObject({ 가영: 2, 나영: 4, 다영: 0 });
});

it("일반인이 이기면 1점, 먼저 지목한 사람은 1점 더. 안 들킨 스파이도 일반인처럼 받는다", () => {
  expect(round({ spies: ["가영"], how: "found", accuser: ["다영"] })).toEqual({ 가영: 0, 나영: 1, 다영: 2, 라영: 1, 마영: 1 });
  expect(round({ spies: ["가영", "나영"], how: "found", caught: ["나영"], accuser: ["가영"] })).toMatchObject({ 가영: 2, 나영: 0, 다영: 1 });
  expect(round({ spies: ["가영", "나영"], how: "miss" })).toMatchObject({ 가영: 0, 나영: 0, 다영: 1 });
});
