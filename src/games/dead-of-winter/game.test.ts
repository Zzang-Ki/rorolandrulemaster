import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("비밀목표를 이룬 사람만 이긴다. 아무도 없을 수도 있다", () => {
  expect(play(game, 4).outcome).toBeNull();
  expect(play(game, 4, { main: { shared: { end: "goal" }, 가영: { secret: true }, 다영: { secret: true } } }).outcome!.log).toEqual({ type: "winner", picked: ["가영", "다영"] });
  expect(play(game, 4, { main: { shared: { end: "morale" } } }).outcome!.log).toEqual({ type: "winner", picked: [] });
});

it("둘이 하거나 완전 협력이면 공동목표로 함께 이기고 진다", () => {
  expect(play(game, 2, { main: { shared: { end: "goal" } } }).outcome!.log).toEqual({ type: "coop", won: true });
  expect(play(game, 4, { options: ["coop"], main: { shared: { end: "rounds" } } }).outcome!.log).toEqual({ type: "coop", won: false });
});
