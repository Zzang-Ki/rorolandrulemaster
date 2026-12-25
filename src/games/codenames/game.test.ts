import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("먼저 시작한 팀은 아홉, 다른 팀은 여덟을 찾으면 이긴다", () => {
  const teams = { 가영: 0, 나영: 1, 다영: 0, 라영: 1 };
  expect(play(game, 4, { teams, main: { shared: { first: "t0" }, t0: { found: 8 }, t1: { found: 7 } } }).outcome).toBeNull();
  expect(play(game, 4, { teams, main: { shared: { first: "t0" }, t0: { found: 8 }, t1: { found: 8 } } }).outcome!.log).toEqual({ type: "winner", picked: ["나영", "라영"] });
});

it("암살자를 만나면 바로 진다", () => {
  expect(play(game, 4, { main: { t0: { assassin: true } } }).outcome!.log.picked).toEqual(["나영", "라영"]);
});

it("둘이나 셋이면 한 팀이고, 이기면 남은 상대 요원이 점수다", () => {
  expect(play(game, 2, { main: { shared: { end: "won", left: 5 } } }).outcome).toMatchObject({ log: { type: "coop", won: true }, details: [{ text: "5점" }] });
  expect(play(game, 3, { main: { shared: { end: "lost" } } }).outcome).toEqual({ log: { type: "coop", won: false } });
});
