import { describe, expect, it } from "vitest";
import { builtInGames } from "../games";
import { headline, logTypeOf, manyWinners, placesOf, rankScores, subject, topTie, type Log } from "./log";
import type { PlayRecord } from "./session";

const people = ["가영", "나영", "다영", "라영"].map((name, i) => ({ id: `p${i + 1}`, name }));
const record = (log: Log, players = people): PlayRecord => ({
  id: "r", gameId: "g", gameName: "게임", kind: "log", playedAt: "2026-12-26T00:00:00Z", updatedAt: "2026-12-26T00:00:00Z", players, options: [], log,
});
const read = (log: Log) => placesOf(record(log)).map((one) => [one.label, one.player.name, one.points].filter((part) => part !== null && part !== "").join(" "));

describe("점수로 적기", () => {
  it("높은 점수부터 등수를 매기고, 같으면 같은 등수", () => {
    expect(read({ type: "high", scores: { p1: 14, p2: 17, p3: 14, p4: -3 } })).toEqual(["1등 나영 17", "2등 가영 14", "2등 다영 14", "4등 라영 -3"]);
  });
  it("낮은 점수가 이기는 게임", () => expect(read({ type: "low", scores: { p1: 14, p2: 17, p3: 2, p4: 20 } })[0]).toBe("1등 다영 2"));
  it("점수를 비워 둔 사람은 등수 없이 맨 뒤에", () => expect(read({ type: "high", scores: { p2: 5, p3: 0 } })).toEqual(["1등 나영 5", "2등 다영 0", "가영", "라영"]));
  it("1등이 동점이면 이긴 사람을 고를 수 있다", () => {
    const log: Log = { type: "high", scores: { p1: 20, p2: 20, p3: 20, p4: 1 } };
    expect(topTie(["p1", "p2", "p3", "p4"], log)).toEqual(["p1", "p2", "p3"]);
    expect(topTie(["p1", "p4"], log)).toEqual([]);
    expect(rankScores(["p1", "p2", "p3", "p4"], { ...log, tieWinner: "p2" }).map((one) => [one.id, one.rank])).toEqual([["p2", 1], ["p1", 2], ["p3", 2], ["p4", 4]]);
  });
});

it("이긴 사람, 진 사람, 순서, 다 같이", () => {
  expect(read({ type: "winner", picked: ["p3"] })).toEqual(["승리 다영", "가영", "나영", "라영"]);
  expect(read({ type: "winner", picked: [] })).toEqual(["패배 가영", "패배 나영", "패배 다영", "패배 라영"]);
  expect(read({ type: "loser", picked: ["p2"] })).toEqual(["패배 나영", "가영", "다영", "라영"]);
  expect(read({ type: "rank", order: ["p4", "p1", "p2", "p3"] })).toEqual(["1등 라영", "2등 가영", "3등 나영", "4등 다영"]);
  expect(read({ type: "coop", won: true })[0]).toBe("승리 가영");
});

it("결과 화면의 큰 글씨", () => {
  const say = (log: Log, players = people) => headline(record(log, players)).text;
  expect(say({ type: "high", scores: { p1: 3, p2: 1 } })).toBe("가영이 이겼어요!");
  expect(say({ type: "high", scores: { p1: 3, p2: 3 } })).toBe("가영, 나영이 이겼어요!");
  expect(say({ type: "winner", picked: [] })).toBe("아무도 못 이겼어요");
  expect(say({ type: "loser", picked: ["p2"] })).toBe("나영이 졌어요");
  expect(say({ type: "coop", won: false })).toBe("이번에는 졌어요");
  expect([subject("나나"), subject("가람"), subject("Tom")]).toEqual(["나나가", "가람이", "Tom가"]);
});

it("보유 게임마다 무엇을 묻는지", () => {
  const ask = (id: string) => { const game = builtInGames.find((one) => one.id === id)!; return [logTypeOf(game), manyWinners(game)]; };
  expect(ask("splendor")).toEqual(["high", false]);
  expect(ask("red-room")).toEqual(["winner", false]);
  expect(ask("bang")).toEqual(["winner", true]);
  expect(ask("codenames")).toEqual(["winner", true]);
  expect(ask("in-a-grove")).toEqual(["loser", false]);
  expect(ask("great-dalmuti")).toEqual(["rank", false]);
  expect(ask("spirit-island")).toEqual(["coop", false]);
});
