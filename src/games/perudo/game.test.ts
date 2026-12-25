import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

const dice = (values: number[]) => Object.fromEntries(["가영", "나영", "다영"].map((name, i) => [name, { dice: values[i] }]));
it("한 명만 남으면 끝나고, 늦게 떨어진 사람이 위다", () => {
  expect(play(game, 3).outcome).toBeNull();
  const { state, context } = play(game, 3, { main: dice([2, 0, 3]) });
  expect(state.main.cells["나영"].out).toBe(1);
  const next = game.sheet.after!({ ...state, main: { ...state.main, cells: { ...state.main.cells, 가영: { dice: 0 } } } }, context);
  expect(game.outcome!(next, context)!.log).toEqual({ type: "rank", order: ["다영", "가영", "나영"] });
});
