import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game, { rolesFor } from "./game";

const table = (rows: Record<string, [string, boolean]>) => ({ main: Object.fromEntries(Object.entries(rows).map(([name, [role, dead]]) => [name, { role, dead }])) });
it("인원마다 역할 수가 맞다", () => {
  expect([4, 5, 6, 7].map((n) => Object.values(rolesFor(n)).reduce((a, b) => a + b))).toEqual([4, 5, 6, 7]);
});

it("보안관이 쓰러지면 무법자가 이긴다. 무법자가 모두 죽었어도 그렇다(룰북 예시)", () => {
  const { outcome } = play(game, 5, table({ 가영: ["sheriff", true], 나영: ["outlaw", true], 다영: ["outlaw", true], 라영: ["deputy", false], 마영: ["renegade", false] }));
  expect(outcome!.log).toEqual({ type: "winner", picked: ["나영", "다영"] });
});

it("배신자 혼자 살아남으면 배신자가 이긴다", () => {
  const { outcome } = play(game, 4, table({ 가영: ["sheriff", true], 나영: ["outlaw", true], 다영: ["outlaw", true], 라영: ["renegade", false] }));
  expect(outcome!.log.picked).toEqual(["라영"]);
});

it("무법자와 배신자가 모두 쓰러지면 보안관과 부관이 이긴다", () => {
  const { outcome } = play(game, 5, table({ 가영: ["sheriff", false], 나영: ["outlaw", true], 다영: ["outlaw", true], 라영: ["deputy", true], 마영: ["renegade", true] }));
  expect(outcome!.log.picked).toEqual(["가영", "라영"]);
});

it("배신자가 남아 있으면 아직 끝나지 않고, 역할 수가 다르면 알려 준다", () => {
  expect(play(game, 4, table({ 가영: ["sheriff", false], 나영: ["outlaw", true], 다영: ["outlaw", true], 라영: ["renegade", false] })).outcome).toBeNull();
  const { view } = play(game, 4, table({ 가영: ["outlaw", false], 나영: ["outlaw", false], 다영: ["outlaw", false] }));
  expect(game.sheet.check!(view)).toEqual({ text: "4명이 하면 무법자 2명이에요", stop: true });
});
