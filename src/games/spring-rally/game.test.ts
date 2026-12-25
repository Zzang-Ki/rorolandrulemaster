import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("이긴 한 명만 고른다", () => {
  expect(play(game, 3).outcome).toBeNull();
  expect(play(game, 3, { main: { shared: { winner: ["나영"] } } }).outcome!.log).toEqual({ type: "winner", picked: ["나영"] });
});
