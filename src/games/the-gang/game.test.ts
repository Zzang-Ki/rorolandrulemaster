import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

const heists = (text: string, options: string[] = []) => play(game, 4, { options, main: { shared: Object.fromEntries([...text].map((one, i) => [`h${i + 1}`, one === "o" ? "ok" : "fail"])) } });
it("금고 셋이면 승리, 경보 셋이면 패배", () => {
  expect(heists("oxox").outcome).toBeNull();
  expect(heists("oxoxo").outcome!.log).toEqual({ type: "coop", won: true });
  expect(heists("xxx").outcome!.log).toEqual({ type: "coop", won: false });
});

it("대도 규칙이면 두 번 실패로 끝난다", () => {
  expect(heists("oxx", ["master"]).outcome!.log.won).toBe(false);
});

it("끝날 때까지만 다음 작전을 물어본다", () => {
  const shown = (text: string) => game.sheet.fields!.filter((one) => one.when!(heists(text).view)).length;
  expect([shown(""), shown("o"), shown("ooo"), shown("oxox")]).toEqual([1, 2, 3, 5]);
});
