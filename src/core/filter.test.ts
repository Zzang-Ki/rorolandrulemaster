import { describe, expect, it } from "vitest";
import { applyFilter, clear, EMPTY_FILTER, relaxHints, relaxPair, unknownGames, type Filter } from "./filter";
import type { Game } from "./library";

const game = (id: string, over: Partial<Game> = {}): Game => ({
  id, name: id, players: { min: 2, max: 4 }, playersSource: { from: "official" }, time: { min: 30, max: 45 },
  timeSource: { from: "official" }, bestPlayers: [3], difficulty: 2, genres: ["전략"], ready: false, custom: false, ...over,
});
const f = (over: Partial<Filter>): Filter => ({ ...EMPTY_FILTER, ...over });
const ids = (games: Game[]) => games.map((g) => g.id);

const games = [
  game("a"),
  game("b", { players: { min: 3, max: null }, bestPlayers: [6], time: { min: 20, max: 20 }, difficulty: 1, genres: ["파티", "카드"] }),
  game("c", { players: { min: 1, max: 7 }, bestPlayers: [2, 3, 4], time: { min: 30, max: 30, perPlayer: true }, difficulty: 4 }),
  game("d", { players: null, time: null, difficulty: null, bestPlayers: [] }),
];

describe("거르기", () => {
  it("조건이 없으면 전부", () => expect(applyFilter(games, EMPTY_FILTER)).toHaveLength(4));
  it("가능 인원과 추천 인원은 다르다", () => {
    expect(ids(applyFilter(games, f({ players: 4 })))).toEqual(["a", "b", "c"]);
    expect(ids(applyFilter(games, f({ players: 4, playersBy: "best" })))).toEqual(["c"]);
  });
  it("위로 제한 없는 게임은 12명도 된다", () => expect(ids(applyFilter(games, f({ players: 12 })))).toEqual(["b"]));
  it("한 명당 시간은 고른 인원으로 계산한다", () => {
    expect(ids(applyFilter(games, f({ players: 3, time: ["two"] })))).toEqual(["c"]); // 90분
    expect(ids(applyFilter(games, f({ players: 7, time: ["long"] })))).toEqual(["c"]); // 210분
  });
  it("시간 칸의 경계: 30분은 30분 이하, 45분은 31~60분", () => {
    expect(ids(applyFilter(games, f({ time: ["short"] })))).toEqual(["b"]);
    expect(ids(applyFilter(games, f({ time: ["short", "hour"] })))).toEqual(["a", "b"]);
  });
  it("같은 조건 안에서는 하나라도, 다른 조건끼리는 모두", () => {
    expect(ids(applyFilter(games, f({ genres: ["카드", "전략"], difficulty: [1, 2] })))).toEqual(["a", "b"]);
  });
  it("정보가 없어 빠진 게임을 따로 알려 준다", () => {
    expect(ids(unknownGames(games, f({ players: 4 })))).toEqual(["d"]);
    expect(ids(unknownGames(games, f({ players: 4, genres: ["파티"] })))).toEqual([]);
    expect(unknownGames(games, EMPTY_FILTER)).toEqual([]);
  });
});

describe("맞는 게임이 없을 때", () => {
  it("하나 풀면 나오는 조건을 많이 나오는 순서로", () => {
    const filter = f({ players: 6, playersBy: "best", difficulty: [4] });
    expect(applyFilter(games, filter)).toHaveLength(0);
    const hints = relaxHints(games, filter);
    expect(hints.map((h) => h.label)).toEqual(expect.arrayContaining(["best-to-can", "players", "difficulty"]));
    for (const hint of hints) expect(applyFilter(games, hint.filter)).toHaveLength(hint.count);
  });
  it("하나만 풀어서는 안 되면 두 개를 찾는다", () => {
    const filter = f({ players: 12, difficulty: [5], genres: ["협력"] });
    expect(relaxHints(games, filter)).toEqual([]);
    const pair = relaxPair(games, filter)!;
    expect(new Set(pair.pair)).toEqual(new Set(["difficulty", "genres"]));
    expect(applyFilter(games, pair.filter)).toHaveLength(pair.count);
  });
  it("조건 하나를 지운다", () => expect(clear(f({ players: 3, genres: ["카드"] }), "players")).toMatchObject({ players: null, genres: ["카드"] }));
});
