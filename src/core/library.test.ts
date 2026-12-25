import { describe, expect, it } from "vitest";
import { builtInGames, hasScreen } from "../games";
import { DIFFICULTIES, GENRES } from "../games/types";
import { applyEdit, buildLibrary, canPlay, longestTime, needsCheck, playersText, shortPlayers, shortTime, timeText } from "./library";

const find = (id: string) => builtInGames.find((game) => game.id === id)!;

describe("보유 게임 목록", () => {
  it("56종이 모두 있고 id와 이름이 겹치지 않는다", () => {
    expect(builtInGames).toHaveLength(56);
    expect(new Set(builtInGames.map((game) => game.id)).size).toBe(56);
    expect(new Set(builtInGames.map((game) => game.name)).size).toBe(56);
  });

  it.each(builtInGames.map((game) => [game.name, game] as const))("%s: 값이 앞뒤가 맞는다", (_, game) => {
    if (game.players) expect(game.players.max ?? Infinity).toBeGreaterThanOrEqual(game.players.min);
    else expect(game.playersSource.from).toBe("unchecked");
    if (game.time) expect(game.time.max).toBeGreaterThanOrEqual(game.time.min);
    else expect(game.timeSource.from).toBe("unchecked");
    for (const count of game.bestPlayers) expect(canPlay(game, count)).toBe(true);
    for (const genre of game.genres) expect(GENRES).toContain(genre);
    if (game.expansionOf) expect(find(game.expansionOf)).toBeDefined();
    expect(game.description).toBeTruthy();
    expect(["high", "low", "winner", "loser", "rank", "team", "coop"]).toContain(game.result);
    expect(DIFFICULTIES).toContain(game.difficulty);
    if (game.weight) expect(game.difficulty).toBe(Math.min(6, Math.max(1, Math.floor((game.weight - 1) * 2) + 1)));
    else expect(game.difficultyEstimated || game.playersSource.from === "box").toBe(true); // box: 직접 알려 준 값
    expect(game.winners !== undefined).toBe(game.result === "winner");
    if (game.rulebook) expect(game.rulebook.url).toMatch(/^https?:\/\//);
  });
});

describe("표시 문구", () => {
  it("인원과 시간", () => {
    expect(playersText({ min: 2, max: 4 })).toBe("2~4명");
    expect(playersText({ min: 3, max: null })).toBe("3명 이상");
    expect(playersText(null)).toBe("인원 모름");
    expect(timeText({ min: 30, max: 30, perPlayer: true })).toBe("한 명당 30분");
    expect(timeText({ min: 30, max: 45 })).toBe("30~45분");
  });
  it("목록 카드에 쓰는 짧은 표시", () => {
    expect([shortPlayers({ min: 4, max: 8 }), shortPlayers({ min: 2, max: null }), shortPlayers({ min: 4, max: 4 }), shortPlayers(null)]).toEqual(["4~8", "2+", "4", null]);
    expect([shortTime({ min: 30, max: 30 }), shortTime({ min: 30, max: 45 }), shortTime({ min: 30, max: 30, perPlayer: true }), shortTime(null)]).toEqual(["30'", "30~45'", "30'/명", null]);
  });
  it("한 명당 시간은 인원을 곱한다", () => {
    expect(longestTime(find("caverna"), 4)).toBe(120);
    expect(longestTime(find("caverna"), null)).toBe(210);
    expect(longestTime(find("skull-king"), 2)).toBe(45);
  });
});

describe("앱에서 고친 값", () => {
  it("원본 위에 덮어 쓰고, 확인된 것으로 바뀐다", () => {
    const red = { ...find("red-room"), players: null, playersSource: { from: "unchecked" }, time: null, timeSource: { from: "unchecked" } } as const;
    expect(needsCheck(red)).toBe(true);
    const edited = applyEdit(red, {
      gameId: red.id, players: { min: 2, max: 6 }, time: { min: 60, max: 60 }, difficulty: 3, updatedAt: "2026-12-25",
    });
    expect(edited.players).toEqual({ min: 2, max: 6 });
    expect(needsCheck(edited)).toBe(false);
    expect(red.players).toBeNull();
  });
  it("직접 등록한 게임은 준비 중으로 나온다", () => {
    const list = buildLibrary(builtInGames, [{ id: "c1", name: "새 게임", createdAt: "", updatedAt: "" }], [], hasScreen);
    expect(list).toHaveLength(57);
    expect(list.find((game) => game.id === "c1")).toMatchObject({ ready: false, custom: true });
  });
  it("가나다순이다", () => {
    const names = buildLibrary(builtInGames, [], [], (id) => id === "skull-king").map((game) => game.name);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, "ko")));
  });
});
