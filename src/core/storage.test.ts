import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import type { GameModule } from "../games/types";
import { fakeGame } from "../test/fakeGame";
import { BackupError, exportBackup, importBackup, parseBackup } from "./backup";
import { openDB } from "idb";
import { openDb, type Db } from "./db";
import { placesOf } from "./log";
import { gatherPeople, inOrder, keepPeople, nameInUse, renamePerson } from "./people";
import { change, finish, lastPlayedMap, startSession, undo, UNDO_LIMIT, upgrade } from "./session";

const module = fakeGame as unknown as GameModule;
const players = [
  { id: "p1", name: "가영", color: "red" },
  { id: "p2", name: "나영", color: "blue" },
];
const at = (n: number) => `2026-12-25T10:${String(n).padStart(2, "0")}:00.000Z`;
const begin = (id = "s1") => startSession(module, { id: "fake", name: "가짜 게임" }, { players, options: [] }, at(0), id);
let n = 0;
let db: Db;
beforeEach(async () => { db = await openDb(`test-${n++}`); });

describe("진행 중인 게임", () => {
  it("입력하고 되돌리면 그 전 상태로 돌아간다", () => {
    const one = change(begin(), { p1: 1, p2: 0 }, at(1));
    const two = change(one, { p1: 1, p2: 5 }, at(2));
    expect(undo(two, at(3)).state).toEqual({ p1: 1, p2: 0 });
    expect(undo(undo(two, at(3)), at(4)).state).toEqual({ p1: 0, p2: 0 });
    expect(undo(begin(), at(1)).past).toEqual([]);
  });
  it("되돌리기는 정해진 칸까지만 쌓인다", () => {
    let session = begin();
    for (let i = 1; i <= UNDO_LIMIT + 20; i++) session = change(session, { p1: i, p2: 0 }, at(1));
    expect(session.past).toHaveLength(UNDO_LIMIT);
  });
  it("앱을 껐다 켜도 저장한 그대로 이어진다", async () => {
    const session = change(begin(), { p1: 3, p2: 1 }, at(1));
    await db.put("sessions", session);
    db.close();
    const again = await openDb(`test-${n - 1}`);
    expect(await again.get("sessions", "s1")).toEqual(session);
  });
  it("끝내면 순위와 점수가 기록에 남는다", () => {
    const record = finish(change(begin(), { p1: 3, p2: 7 }, at(1)), module, at(9));
    expect(record.summary?.standings).toEqual([{ playerId: "p2", rank: 1, total: 7 }, { playerId: "p1", rank: 2, total: 3 }]);
    expect(record).toMatchObject({ playedAt: at(0), players, kind: "score" });
  });
  it("게임이 바뀌면 예전 진행을 옮기고, 못 옮기면 알려 준다", () => {
    const next = { ...module, version: 2, migrate: (old: unknown) => ({ ...(old as object), bonus: 0 }) } as GameModule;
    expect(upgrade(change(begin(), { p1: 1 }, at(1)), next)).toMatchObject({ moduleVersion: 2, state: { p1: 1, bonus: 0 }, past: [{ bonus: 0 }] });
    expect(() => upgrade(begin(), { ...module, version: 2 })).toThrow("이어 할 수 없어요");
    expect(() => upgrade({ ...begin(), moduleVersion: 3 }, next)).toThrow();
  });
  it("게임마다 가장 최근 날짜를 찾는다", () => {
    const record = finish(begin(), module, at(9));
    const map = lastPlayedMap([record, { ...record, playedAt: at(30) }, { ...record, playedAt: at(10) }]);
    expect(map.get("fake")).toBe(at(30));
  });
});

describe("앱이 바뀔 때", () => {
  it("다섯 단계 난이도로 고쳐 둔 값을 여섯 단계로 옮기고, 기록은 그대로 둔다", async () => {
    const name = `old-${n++}`;
    const old = await openDB(name, 1, {
      upgrade(db) {
        const records = db.createObjectStore("records", { keyPath: "id" });
        records.createIndex("gameId", "gameId");
        records.createIndex("playedAt", "playedAt");
        for (const store of ["sessions", "customGames", "players"]) db.createObjectStore(store, { keyPath: "id" });
        db.createObjectStore("edits", { keyPath: "gameId" });
      },
    });
    const record = finish(begin("r1"), module, at(1));
    await old.put("records", record);
    await old.put("edits", { gameId: "ark-nova", difficulty: 5, updatedAt: at(1) });
    await old.put("edits", { gameId: "catan", players: { min: 3, max: 6 }, updatedAt: at(1) });
    old.close();
    const now = await openDb(name);
    expect(await now.get("edits", "ark-nova")).toEqual({ gameId: "ark-nova", difficulty: 6, updatedAt: at(1) });
    expect(await now.get("edits", "catan")).toEqual({ gameId: "catan", players: { min: 3, max: 6 }, updatedAt: at(1) });
    expect(await now.get("records", "r1")).toEqual(record);
    now.close();
    expect((await (await openDb(name)).get("edits", "ark-nova"))?.difficulty).toBe(6);
  });
});

/** 0.2.1 버전이 만들던 저장소 모양 그대로 */
async function openOld(name: string) {
  return openDB(name, 1, {
    upgrade(db) {
      const records = db.createObjectStore("records", { keyPath: "id" });
      records.createIndex("gameId", "gameId");
      records.createIndex("playedAt", "playedAt");
      for (const store of ["sessions", "customGames", "players"]) db.createObjectStore(store, { keyPath: "id" });
      db.createObjectStore("edits", { keyPath: "gameId" });
    },
  });
}

describe("0.2.1 버전에서 쓰던 기록", () => {
  const session = change(begin("s9"), { p1: 4, p2: 2 }, at(3));
  const record = finish(session, module, at(4));
  const played = { id: "d1", gameId: "scout", gameName: "스카우트", kind: "played", playedAt: at(2), updatedAt: at(2), players: [], options: [] };
  const saved = { id: "p1", name: "가영", color: "red", updatedAt: at(1) };

  it("색이 적힌 기록, 이름, 하던 게임이 한 글자도 바뀌지 않고 이어진다", async () => {
    const name = `v021-${n++}`;
    const old = await openOld(name);
    await old.put("records", record);
    await old.put("records", played);
    await old.put("sessions", { ...session, id: "s10" });
    await old.put("players", saved);
    await old.put("customGames", { id: "my-1", name: "우리집 게임", createdAt: at(1), updatedAt: at(1) });
    old.close();
    const now = await openDb(name);
    expect(await now.get("records", "s9")).toEqual(record);
    expect(await now.get("records", "d1")).toEqual(played);
    expect(await now.get("sessions", "s10")).toEqual({ ...session, id: "s10" });
    expect(await now.get("players", "p1")).toEqual(saved);
    expect((await now.get("customGames", "my-1"))?.name).toBe("우리집 게임");
    expect(await now.getAll("photos")).toEqual([]);
    expect(placesOf((await now.get("records", "s9"))!).map((one) => [one.label, one.player.name, one.points])).toEqual([["1등", "가영", 4], ["2등", "나영", 2]]);
    expect(placesOf((await now.get("records", "d1"))!)).toEqual([]);
  });
  it("그때 내보낸 파일도 그대로 읽는다", async () => {
    const file = { app: "rulma", format: 1, exportedAt: at(5), records: [record, played], sessions: [], edits: [], customGames: [], players: [saved] };
    expect(await importBackup(db, parseBackup(JSON.stringify(file)))).toEqual({ added: 4, updated: 0, kept: 0 });
    // 이름표가 없던 때의 이름은 기록에서 찾는다
    expect((await db.getAll("people")).map((one) => one.name)).toEqual(["가영", "나영"]);
    expect(await db.get("records", "s9")).toEqual(record);
  });
});

/** 0.14.0 버전이 만들던 저장소 모양 그대로 */
async function open014(name: string) {
  return openDB(name, 5, {
    upgrade(db) {
      const records = db.createObjectStore("records", { keyPath: "id" });
      records.createIndex("gameId", "gameId");
      records.createIndex("playedAt", "playedAt");
      for (const store of ["sessions", "customGames", "players", "rulebooks", "rulebookFiles"]) db.createObjectStore(store, { keyPath: "id" });
      for (const store of ["edits", "photos", "rosters"]) db.createObjectStore(store, { keyPath: "gameId" });
    },
  });
}

describe("게임마다 이름이 따로 있던 0.14.0에서 올라올 때", () => {
  const won = (id: string, gameId: string, minute: number, names: [string, string][]) => ({
    id, gameId, gameName: gameId, kind: "log" as const, playedAt: at(minute), updatedAt: at(minute), options: [],
    players: names.map(([pid, name]) => ({ id: pid, name })), log: { type: "winner" as const, picked: [names[0][0]] },
  });
  // 같은 사람이 게임마다 다른 id로 있다. 다영은 스카우트 이름표에서 뺀 사람
  const records = [won("r1", "scout", 1, [["s1", "가영"], ["s2", "다영"]]), won("r2", "red-room", 2, [["r1", "나영"], ["r2", "가영"]]), won("r3", "catan", 3, [["c1", "라영"], ["c2", "가영"]])];
  const rosters = [
    { gameId: "scout", people: [{ id: "s1", name: "가영" }], updatedAt: at(4) },
    { gameId: "red-room", people: [{ id: "r1", name: "나영" }, { id: "r2", name: "가영" }, { id: "r3", name: "마영" }], updatedAt: at(5) },
  ];
  const session = { ...begin("s1"), players: [{ id: "x1", name: "가영" }, { id: "x2", name: "바영" }], updatedAt: at(6) };

  it("같은 이름은 한 사람으로 모이고, 기록과 하던 판과 옛 이름표는 한 글자도 바뀌지 않는다", async () => {
    const name = `v014-${n++}`;
    const old = await open014(name);
    for (const record of records) await old.put("records", record);
    for (const roster of rosters) await old.put("rosters", roster);
    await old.put("sessions", session);
    old.close();
    const now = await openDb(name);
    expect((await now.getAll("people")).map((one) => one.name).sort()).toEqual(["가영", "나영", "라영", "마영", "바영"]);
    expect(await now.getAll("records")).toEqual(records);
    expect(await now.getAll("sessions")).toEqual([session]);
    expect((await now.getAll("rosters")).sort((a, b) => b.gameId.localeCompare(a.gameId))).toEqual(rosters);
    // 다시 열어도 그대로이고, 뺀 사람이 되살아나지 않는다
    await now.delete("people", "마영");
    now.close();
    expect((await (await openDb(name)).getAll("people"))).toHaveLength(4);
  });
  it("아무것도 없어도 열린다", async () => {
    const name = `v014-${n++}`;
    (await open014(name)).close();
    expect(await (await openDb(name)).getAll("people")).toEqual([]);
  });
  it("그때 내보낸 파일도 이름을 하나로 모아 읽는다", async () => {
    const file = { app: "rulma", format: 4, exportedAt: at(9), records, sessions: [], edits: [], customGames: [], photos: [], rosters };
    await importBackup(db, parseBackup(JSON.stringify(file)));
    expect((await db.getAll("people")).map((one) => one.name).sort()).toEqual(["가영", "나영", "라영", "마영"]);
    expect(await db.count("rosters")).toBe(0);
  });
  it("이 게임을 최근에 한 사람이 앞에 온다", () => {
    const people = gatherPeople(rosters, records, [session]);
    const recent = [...records].reverse();
    expect(inOrder(people, recent, "scout").map((one) => one.name)).toEqual(["가영", "라영", "나영", "마영", "바영"]);
    expect(inOrder(people, recent, "red-room")[0].name).toBe("나영");
  });

  const fill = async () => {
    for (const record of records) await db.put("records", record);
    await db.put("sessions", session);
    await keepPeople(db, [{ id: "a", name: "가영" }, { id: "b", name: "나영" }], at(7));
    await keepPeople(db, [{ id: "z", name: "가영" }], at(8)); // 이미 있으면 그대로 둔다
  };
  const names = async () => (await db.getAll("records")).map((one) => one.players.map((player) => player.name).join());
  it("이름을 고치면 모든 게임의 기록과 하던 판에서 바뀌고, 되돌릴 수 있다", async () => {
    await fill();
    const undo = await renamePerson(db, "가영", "하영", at(9));
    expect(await names()).toEqual(["하영,다영", "나영,하영", "라영,하영"]);
    expect((await db.get("sessions", "s1"))!.players[0]).toEqual({ id: "x1", name: "하영" });
    expect(await db.getAll("people")).toMatchObject([{ id: "b", name: "나영" }, { id: "a", name: "하영" }]);
    await undo(db);
    expect(await db.getAll("records")).toEqual(records);
    expect(await db.getAll("sessions")).toEqual([session]);
    expect(await db.getAll("people")).toMatchObject([{ id: "a", name: "가영" }, { id: "b", name: "나영" }]);
  });
  it("같이 한 적이 없으면 한 사람으로 합칠 수 있고, 되돌릴 수 있다", async () => {
    await fill();
    const [people, games] = [await db.getAll("people"), await db.getAll("records")];
    expect(nameInUse("가영", "나영", people, games)).toBe("together");
    expect(nameInUse("다영", "나영", people, games)).toBe("same"); // 이름표에는 없어도 기록에 있다
    expect(nameInUse("하영", "나영", people, games)).toBe("free");
    const undo = await renamePerson(db, "나영", "다영", at(9));
    expect(await names()).toEqual(["가영,다영", "다영,가영", "라영,가영"]);
    await db.delete("records", "r2"); // 되돌리기 전에 지운 판은 되살아나지 않는다
    await undo(db);
    expect(await names()).toEqual(["가영,다영", "라영,가영"]);
    expect((await db.getAll("people")).map((one) => one.name)).toEqual(["가영", "나영"]);
  });
});

describe("내보내기와 불러오기", () => {
  const record = (id: string, updated: number) => ({ ...finish(begin(id), module, at(updated)) });

  it("다른 기기로 그대로 옮겨진다", async () => {
    await db.put("records", record("r1", 1));
    await db.put("sessions", change(begin("s2"), { p1: 2, p2: 2 }, at(2)));
    await db.put("edits", { gameId: "red-room", difficulty: 3, updatedAt: at(1) });
    await db.put("customGames", { id: "c1", name: "새 게임", createdAt: at(1), updatedAt: at(1) });
    await db.put("people", { id: "p1", name: "가영", updatedAt: at(1) });
    await db.put("photos", { gameId: "catan", data: "data:image/jpeg;base64,AAAA", updatedAt: at(1) });
    const text = JSON.stringify(await exportBackup(db, at(3)));
    const other = await openDb(`other-${n++}`);
    expect(await importBackup(other, parseBackup(text))).toEqual({ added: 6, updated: 0, kept: 0 });
    expect({ ...(await exportBackup(other, at(3))) }).toEqual(JSON.parse(text));
  });
  it("합치기만 하고, 같은 기록은 나중 것이 남는다", async () => {
    await db.put("records", record("mine", 1));
    await db.put("records", record("both", 5));
    const backup = parseBackup(JSON.stringify({ ...(await exportBackup(db, at(6))), records: [record("both", 3), record("theirs", 2)] }));
    expect(await importBackup(db, backup)).toEqual({ added: 1, updated: 0, kept: 1 });
    expect((await db.getAllKeys("records")).sort()).toEqual(["both", "mine", "theirs"]);
    expect((await db.get("records", "both"))?.updatedAt).toBe(at(5));
    const newer = { ...backup, records: [record("both", 8)] };
    expect(await importBackup(db, newer)).toEqual({ added: 0, updated: 1, kept: 0 });
  });
  it("난이도가 다섯 단계일 때 만든 파일은 여섯 단계로 옮겨 읽는다", () => {
    const old = { app: "rulma", format: 1, exportedAt: at(1), records: [], sessions: [], customGames: [], players: [],
      edits: [1, 2, 3, 4, 5, undefined].map((difficulty, i) => ({ gameId: `g${i}`, difficulty, updatedAt: at(1) })) };
    expect(parseBackup(JSON.stringify(old)).edits.map((e) => e.difficulty)).toEqual([1, 2, 3, 5, 6, undefined]);
  });
  it("두 번 불러와도 늘어나지 않는다", async () => {
    await db.put("records", record("r1", 1));
    const backup = await exportBackup(db, at(3));
    await importBackup(db, backup);
    expect(await db.count("records")).toBe(1);
  });
  it("이미 끝난 게임은 진행 중으로 되살아나지 않는다", async () => {
    await db.put("records", record("s1", 9));
    const old = { ...(await exportBackup(db, at(3))), records: [], sessions: [begin("s1")] };
    await importBackup(db, old);
    expect(await db.count("sessions")).toBe(0);
    // 반대로, 저쪽에서 끝낸 게임이 이쪽에 진행 중으로 남아 있으면 기록으로 바뀐다
    await db.put("sessions", begin("s3"));
    await importBackup(db, { ...old, sessions: [], records: [record("s3", 9)] });
    expect(await db.count("sessions")).toBe(0);
    expect(await db.get("records", "s3")).toBeDefined();
  });
  it.each([
    ["아무 글자", "hello"],
    ["다른 앱 파일", JSON.stringify({ app: "futsal" })],
    ["망가진 기록", JSON.stringify({ app: "rulma", format: 1, records: [{ id: "x" }], sessions: [], edits: [], customGames: [], players: [] })],
    ["빠진 칸", JSON.stringify({ app: "rulma", format: 1, records: [] })],
    ["더 새로운 형식", JSON.stringify({ app: "rulma", format: 6 })],
    ["망가진 이름표", JSON.stringify({ app: "rulma", format: 4, records: [], sessions: [], edits: [], customGames: [], photos: [], rosters: [{ gameId: "x", people: [{ id: 1 }], updatedAt: "2026-12-25" }] })],
    ["사진이 아닌 것", JSON.stringify({ app: "rulma", format: 3, records: [], sessions: [], edits: [], customGames: [], players: [], photos: [{ gameId: "x", data: "https://example.com", updatedAt: "2026-12-25" }] })],
  ])("%s은 받지 않는다", (_, text) => expect(() => parseBackup(text)).toThrow(BackupError));
});
