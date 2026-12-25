import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("여섯 가지를 더하고, 동점이면 남은 먹이를 물어본다", () => {
  const main = { 가영: { birds: "20+15", bonus: "7", goals: "10", eggs: "12", food: "3", tucked: "4" }, 나영: { birds: "71" } };
  const asked = play(game, 2, { main });
  expect(asked.totals).toEqual({ 가영: 71, 나영: 71 });
  expect(asked.ask).toBe("남은 먹이 토큰이 많은 쪽");
  expect(play(game, 2, { main, tie: "나영" }).winners).toEqual(["나영"]);
  expect(play(game, 2, { main, tie: null }).winners).toEqual(["가영", "나영"]);
});
