import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("영토와 퀘스트를 더한다", () => {
  expect(play(game, 5, { main: { 마영: { lands: "6*3+2*1", quests: "10+20" } } }).totals["마영"]).toBe(50);
});
