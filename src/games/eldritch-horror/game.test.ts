import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("이겼을 때만 점수를 매기고, 3개마다 세는 것은 올림한다", () => {
  const { outcome } = play(game, 4, { main: { shared: { end: "won", gates: 2, monsters: "7", curses: 1, rumors: 1, clues: "4", blessings: 1, doom: 5 } } });
  expect(outcome).toMatchObject({ log: { type: "coop", won: true }, details: [{ text: "1점" }] });
  expect(play(game, 4, { main: { shared: { end: "lost" } } }).outcome).toEqual({ log: { type: "coop", won: false } });
});
