import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("다이얼 점수가 같으면 남은 마나를 물어본다", () => {
  expect(play(game, 2, { main: { 가영: { dial: "9" }, 나영: { dial: "9" } } }).ask).toBe("앞에 남은 마나가 많은 쪽");
});
