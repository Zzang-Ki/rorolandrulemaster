import { expect, it } from "vitest";
import { builtInGames } from "../games";
import type { Log } from "./log";
import { rankingsOf, topThree, type Row } from "./ranking";
import type { PlayRecord } from "./session";

let n = 0;
/** 이름 그대로 결과를 적는다. id는 판마다 다르게 붙여서 이름으로만 이어지는지 본다. */
function play(gameId: string, names: string[], log: Log | ((id: (name: string) => string) => Log), day = n): PlayRecord {
  const mark = n++;
  const id = (name: string) => `${mark}-${name}`;
  const at = new Date(Date.UTC(2026, 10, 1 + day)).toISOString();
  return { id: `r${mark}`, gameId, gameName: gameId, kind: "log", playedAt: at, updatedAt: at, options: [], players: names.map((name) => ({ id: id(name), name })), log: typeof log === "function" ? log(id) : log };
}
const won = (gameId: string, names: string[], ...winners: string[]) => play(gameId, names, (id) => ({ type: "winner", picked: winners.map(id) }));
/** 저장소에서 읽은 것처럼 최근 것을 앞에 둔다 */
const rank = (...plays: PlayRecord[]) => rankingsOf([...plays].sort((a, b) => b.playedAt.localeCompare(a.playedAt)), builtInGames);
const show = (rows: Row[]) => rows.map((row) => `${row.rank ?? "-"} ${row.name} ${Math.round(row.value * 100) / 100}`);
const times = <T,>(count: number, make: () => T) => Array.from({ length: count }, make);

it("승률은 3판을 채운 사람만 순위에 오르고, 같으면 많이 이긴 사람이 앞", () => {
  const { rows } = rank(
    won("scout", ["가영", "라영"], "라영"), won("scout", ["가영", "라영"], "라영"), // 라영은 2판 모두 이겼지만 순위 밖
    ...times(4, () => won("scout", ["가영", "나영"], "가영")), ...times(2, () => won("scout", ["나영", "다영"], "나영")),
    won("scout", ["가영", "다영"], "다영"), won("scout", ["가영", "다영"], "다영"),
  );
  // 가영 8판 4승, 다영 4판 2승, 나영 6판 2승
  expect(show(rows.rate)).toEqual(["1 가영 0.5", "2 다영 0.5", "3 나영 0.33", "- 라영 1"]);
  expect(show(rows.wins)).toEqual(["1 가영 4", "2 나영 2", "2 다영 2", "2 라영 2"]);
});

it("개인전, 팀전, 협동전을 나눈다", () => {
  const four = ["가영", "나영", "다영", "라영"];
  const { rows } = rank(
    ...times(3, () => won("codenames", four, "가영", "나영")), ...times(3, () => won("bang", four, "다영")),
    ...times(3, () => won("red-room", four, "라영")),
    ...times(3, () => play("spirit-island", ["가영", "라영"], { type: "coop", won: true })), play("codenames", ["나영", "라영"], { type: "coop", won: false }),
  );
  expect(show(rows.team).slice(0, 3)).toEqual(["1 가영 0.5", "1 나영 0.5", "1 다영 0.5"]);
  expect(show(rows.solo)[0]).toBe("1 라영 1");
  expect(show(rows.coop)).toEqual(["1 가영 1", "2 라영 0.75", "- 나영 0"]);
  expect(rows.wins.find((row) => row.name === "가영")?.wins).toBe(3); // 협동전은 다승에 넣지 않는다
});

it("둘씩 팀을 짓는 인원이면 점수로 적었어도 팀전이다", () => {
  const names = ["가", "나", "다", "라", "마", "바", "사", "아"];
  const scores = (id: (name: string) => string) => ({ type: "high" as const, scores: Object.fromEntries(names.map((name, i) => [id(name), i < 2 ? 9 : 1])) });
  const { rows } = rank(play("crazy-time", names, scores), play("crazy-time", names.slice(0, 7), scores));
  expect(rows.team).toHaveLength(8);
  expect(rows.solo).toHaveLength(7);
  expect(rows.wins.slice(0, 2).map((row) => [row.name, row.wins])).toEqual([["가", 2], ["나", 2]]);
});

it("함께 1등은 모두 1승, 모두 1등이면 아무도 1승이 아니다", () => {
  const scores = (list: Record<string, number>) => play("splendor", Object.keys(list), (id) => ({ type: "high", scores: Object.fromEntries(Object.entries(list).map(([name, value]) => [id(name), value])) }));
  const { rows } = rank(scores({ 가영: 15, 나영: 15, 다영: 3 }), scores({ 가영: 0, 나영: 0 }));
  expect(rows.wins.map((row) => [row.name, row.wins, row.plays])).toEqual([["가영", 1, 2], ["나영", 1, 2], ["다영", 0, 1]]);
});

it("혼자 한 판, 진 사람만 적는 게임, 날짜만 적은 기록은 승패에 넣지 않는다", () => {
  const dateOnly: PlayRecord = { ...play("scout", [], { type: "winner" }), kind: "played", log: undefined };
  const { rows, games } = rank(won("scout", ["가영"], "가영"), play("in-a-grove", ["가영", "나영", "다영"], (id) => ({ type: "loser", picked: [id("나영")] })), dateOnly);
  expect([rows.rate, rows.wins, rows.strategy, games]).toEqual([[], [], [], []]);
});

it("전략게임 왕은 장르에 전략이 있는 겨루는 게임의 승률", () => {
  const two = ["가영", "나영"];
  const { rows } = rank(
    won("splendor", two, "가영"), won("acquire", two, "가영"), won("wingspan", two, "나영"),
    ...times(5, () => won("skull-king", two, "나영")), ...times(3, () => play("spirit-island", two, { type: "coop", won: true })),
  );
  expect(rows.strategy).toMatchObject([{ name: "가영", wins: 2, plays: 3, rank: 1 }, { name: "나영", wins: 1, plays: 3, rank: 2 }]);
});

it("3등까지만 같은 등수끼리 묶는다", () => {
  const names = (ranks: (number | null)[]) => topThree(ranks.map((rank, i) => ({ name: `${i}`, rank, value: 1, plays: 3, wins: 1 }))).map((group) => group.map((row) => row.name).join(""));
  expect(names([1, 2, 3, 4, null])).toEqual(["0", "1", "2"]);
  expect(names([1, 1, 3, 4])).toEqual(["01", "2"]);
  expect(names([1, 2, 2, 2, 5])).toEqual(["0", "123"]);
  expect(names([1, 1, 1, 4])).toEqual(["012"]);
  expect(names([null, null])).toEqual([]);
});

it("아무도 못 이겼으면 1등도 없다", () => {
  const { rows, games } = rank(...times(3, () => won("bang", ["가영", "나영"])));
  expect(rows.rate.map((row) => row.rank)).toEqual([null, null]);
  expect(rows.wins.map((row) => row.rank)).toEqual([null, null]);
  expect(games).toEqual([]);
});

it("게임별 순위는 많이 한 게임부터, 이긴 판이 많은 순서. 협동전과 못 이긴 사람은 빠진다", () => {
  const three = ["가영", "나영", "다영"];
  const { games } = rank(
    won("scout", three, "가영"), won("scout", three, "나영"), won("scout", three, "가영"), won("splendor", ["가영", "나영"], "가영"), won("splendor", ["가영", "나영"], "나영"),
    won("red-room", ["가영", "다영"], "다영"), play("hotshots", ["가영", "나영"], { type: "coop", won: true }), won("bang", ["가영", "나영"]),
  );
  expect(games.map((game) => [game.gameId, game.plays, show(game.rows)])).toEqual([
    ["scout", 3, ["1 가영 2", "2 나영 1", "- 다영 0"]],
    ["splendor", 2, ["1 가영 1", "1 나영 1"]],
    ["red-room", 1, ["1 다영 1", "- 가영 0"]],
  ]);
});

it("편을 지어 하는 게임은 팀전으로 센다", () => {
  const teams = builtInGames.filter((game) => game.result === "team" || game.teamsFrom).map((game) => game.id).sort();
  expect(teams).toEqual(["avalon", "bandits-payday", "bang", "codenames", "crazy-time", "decrypto", "insider"]);
});
