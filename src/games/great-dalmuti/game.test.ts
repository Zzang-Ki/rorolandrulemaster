import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("나갈 때 남아 있던 사람 수만큼 받고, 마지막 한 명은 0점", () => {
  const out = ["나영", "가영", "라영", "다영"];
  expect(play(game, 5, { rounds: [{ shared: { out } }] }).totals).toEqual({ 나영: 4, 가영: 3, 라영: 2, 다영: 1, 마영: 0 });
});

it("자선 점수는 켰을 때만 물어보고 1점씩", () => {
  const rounds = [{ shared: { out: ["나영", "가영", "라영"], kind: ["가영"] } }];
  expect(play(game, 4, { rounds, options: ["kind"] }).totals["가영"]).toBe(3);
  expect(game.sheet.rounds!.fields.find((one) => one.id === "kind")!.when!(play(game, 4, { rounds }).view)).toBe(false);
});
