/// <reference types="node" />
import "fake-indexeddb/auto";
import { deflateRawSync } from "node:zlib";
import { openDB } from "idb";
import { beforeEach, describe, expect, it } from "vitest";
import { builtInGames } from "../games";
import { openDb, type Db } from "./db";
import { addRulebooks, assignRulebook, booksOf, gameOfFile, isForeign, pickRulebook, removeRulebooks, titleOfFile, type StoredRulebook } from "./rulebooks";
import { readZip } from "./zip";

const file = (name: string, text = "%PDF-1.7 규칙서") => new File([text], name);

/** 시험용 ZIP. name은 글자 또는 이미 부호화한 바이트 */
function zip(entries: { name: string | number[]; body?: string; pack?: boolean; utf8Flag?: boolean }[]): File {
  const parts: Buffer[] = [];
  const list: Buffer[] = [];
  let at = 0;
  for (const { name, body = "%PDF-1.7 규칙서", pack, utf8Flag } of entries) {
    const path = typeof name === "string" ? Buffer.from(name) : Buffer.from(name);
    const raw = Buffer.from(body);
    const data = pack ? deflateRawSync(raw) : raw;
    const head = Buffer.alloc(30);
    head.writeUInt32LE(0x04034b50, 0);
    head.writeUInt16LE(path.length, 26);
    const row = Buffer.alloc(46);
    row.writeUInt32LE(0x02014b50, 0);
    row.writeUInt16LE(utf8Flag ? 0x800 : 0, 8);
    row.writeUInt16LE(pack ? 8 : 0, 10);
    row.writeUInt32LE(data.length, 20);
    row.writeUInt32LE(raw.length, 24);
    row.writeUInt16LE(path.length, 28);
    row.writeUInt32LE(at, 42);
    list.push(row, path);
    parts.push(head, path, data);
    at += 30 + path.length + data.length;
  }
  const directory = Buffer.concat(list);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(directory.length, 12);
  end.writeUInt32LE(at, 16);
  return new File([Buffer.concat([...parts, directory, end])], "규칙서.zip");
}

let n = 0;
let db: Db;
beforeEach(async () => { db = await openDb(`books-${n++}`); });
const add = (files: File[]) => addRulebooks(db, files, builtInGames, "2026-12-26T00:00:00.000Z");

describe("파일 이름으로 게임 찾기", () => {
  // 모아 둔 한글 규칙서의 실제 파일 이름
  it.each([
    ["갱스터_규칙서.pdf", "the-gang", "규칙서"],
    ["그랜드_오스트리아_호텔_규칙서.pdf", "grand-austria-hotel", "규칙서"],
    ["데드_오브_윈터_규칙서.pdf", "dead-of-winter", "규칙서"],
    ["도미니언_규칙서.pdf", "dominion", "규칙서"],
    ["도적단의월급날_규칙서.pdf", "bandits-payday", "규칙서"],
    ["디크립토 (한국어).pdf", "decrypto", "규칙서"],
    ["리버탈리아_규칙서.pdf", "libertalia", "규칙서"],
    ["마르코폴로2_규칙서.pdf", "marco-polo-2", "규칙서"],
    ["모던 아트 (한국어).pdf", "modern-art", "규칙서"],
    ["비티컬처_에센셜_에디션_규칙서.pdf", "viticulture", "규칙서"],
    ["시타델_규칙서.pdf", "citadels", "규칙서"],
    ["아크_노바_규칙서.pdf", "ark-nova", "규칙서"],
    ["아크_노바_용어_해설집.pdf", "ark-nova", "용어 해설집"],
    ["어콰이어_규칙서.pdf", "acquire", "규칙서"],
    ["엘드리치_호러_규칙서.pdf", "eldritch-horror", "규칙서"],
    ["엘드리치_호러_참조_가이드.pdf", "eldritch-horror", "참조 가이드"],
    ["윙스팬_규칙서.pdf", "wingspan", "규칙서"],
    ["정령섬 (한국어, 2025 4쇄).pdf", "spirit-island", "규칙서 (2025 4쇄)"],
    ["카베르나_규칙서.pdf", "caverna", "규칙서"],
    ["카베르나_부록.pdf", "caverna", "부록"],
    ["카탄_규칙서.pdf", "catan", "규칙서"],
    ["코드네임 (한국어, 2015 구판).pdf", "codenames", "규칙서 (2015 구판)"],
    ["콘셉트 (한국어).pdf", "concept", "규칙서"],
    ["크레이지_타임_규칙서.pdf", "crazy-time", "규칙서"],
    ["클랭크_카타콤_규칙서.pdf", "clank-catacombs", "규칙서"],
    ["클랭크_카타콤_토큰상세.pdf", "clank-catacombs", "토큰상세"],
    ["테라포밍_마스_개척기지_규칙서.pdf", "terraforming-mars", "개척기지"],
    ["테라포밍_마스_격동_규칙서.pdf", "terraforming-mars", "격동"],
    ["테라포밍_마스_규칙서.pdf", "terraforming-mars", "규칙서"],
    ["테라포밍_마스_비너스_넥스트_규칙서.pdf", "terraforming-mars", "비너스 넥스트"],
    ["테라포밍_마스_서곡_규칙서.pdf", "terraforming-mars", "서곡"],
    ["테라포밍_마스_업적과기업상_규칙서.pdf", "terraforming-mars", "업적과기업상"],
    ["페어리_링_규칙서.pdf", "fairy-ring", "규칙서"],
  ])("%s", (name, id, title) => {
    for (const path of [name, `규칙서/01_한국어 공식/${name}`.normalize("NFD")]) {
      const game = gameOfFile(path, builtInGames);
      expect(game?.id).toBe(id);
      expect(titleOfFile(path, game)).toEqual({ title, main: title.startsWith("규칙서") });
      expect(isForeign(path)).toBe(false);
    }
  });
  it("이름이 더 긴 게임이 먼저고, 여러 게임에 걸리면 고르지 않는다", () => {
    expect(gameOfFile("킹도미노 거인의 시대.pdf", builtInGames)?.id).toBe("kingdomino-giants");
    expect(gameOfFile("킹도미노.pdf", builtInGames)?.id).toBe("kingdomino");
    expect(gameOfFile("센추리.pdf", builtInGames)).toBeNull();
    expect(gameOfFile("스캔 001.pdf", builtInGames)).toBeNull();
  });
  it("영문 규칙서를 알아본다", () => {
    for (const path of ["갱스터 - The Gang (영어).pdf", "02_영어 공식/킹도미노 (다국어, 구판).pdf", "CoffeeRush_Rules_EN_web.pdf", "Kingdomino-V2-rules-UK.pdf"]) expect(isForeign(path)).toBe(true);
  });
});

describe("규칙서 버튼은 한글이 먼저다", () => {
  const book = (gameId: string, title: string, main: boolean) => ({ id: title, gameId, title, main, fileName: "", size: 1, addedAt: "" }) satisfies StoredRulebook;
  const en = { url: "https://example.com/en.pdf", lang: "en", kind: "pdf" } as const;
  it("넣어 둔 한글, 한글 주소, 영문 주소 순서", () => {
    const books = [book("a", "부록", false), book("a", "규칙서", true), book("b", "규칙서", true)];
    expect(pickRulebook("a", books, en)).toMatchObject({ from: "device", books: [{ title: "규칙서" }, { title: "부록" }] });
    expect(pickRulebook("a", [], en)).toEqual({ from: "link", link: en });
    expect(pickRulebook("a", [], undefined)).toBeNull();
  });
  it("공식 한글 주소를 찾은 게임은 영문 주소로 되돌리지 않는다", () => {
    for (const id of ["decrypto", "modern-art", "spirit-island", "codenames", "concept"]) expect(builtInGames.find((game) => game.id === id)?.rulebook?.lang).toBe("ko");
  });
});

describe("ZIP 읽기", () => {
  it("압축한 것과 안 한 것, 한글 이름의 세 가지 방식", async () => {
    const entries = await readZip(zip([
      { name: "가/나.pdf", utf8Flag: true, pack: true, body: "%PDF-".padEnd(5000, "가") },
      { name: "맥.pdf" },
      { name: [0xc4, 0xab, 0xc5, 0xba, 0x2e, 0x70, 0x64, 0x66] }, // 윈도우의 "카탄.pdf"
      { name: "폴더/" },
    ]));
    expect(entries.map((entry) => entry.path)).toEqual(["가/나.pdf", "맥.pdf", "카탄.pdf"]);
    expect(new TextDecoder().decode(await entries[0].read())).toBe("%PDF-".padEnd(5000, "가"));
    expect(new TextDecoder().decode(await entries[1].read())).toBe("%PDF-1.7 규칙서");
  });
  it("ZIP이 아니면 알린다", async () => {
    await expect(readZip(file("a.zip"))).rejects.toThrow();
  });
});

describe("기기에 넣기", () => {
  it("ZIP에서 한글만 골라 넣고, 다시 넣어도 두 개가 되지 않는다", async () => {
    const bundle = zip([
      { name: "규칙서/01_한국어 공식/갱스터_규칙서.pdf", pack: true },
      { name: "규칙서/02_영어 공식/갱스터 - The Gang (영어).pdf" },
      { name: "__MACOSX/규칙서/._갱스터_규칙서.pdf" },
      { name: "링크 모음.txt" },
    ]);
    const first = await add([bundle, file("카탄_규칙서.pdf")]);
    expect(first).toMatchObject({ foreign: 1, broken: [], full: false });
    expect(first.added.map((book) => book.gameId)).toEqual(["the-gang", "catan"]);
    await add([bundle]);
    const books = await db.getAll("rulebooks");
    expect(books).toHaveLength(2);
    const saved = await db.get("rulebookFiles", booksOf(books, "the-gang")[0].id);
    expect(new TextDecoder().decode(saved!.bytes)).toContain("%PDF-");
  });
  it("PDF가 아닌 것은 빼고 나머지는 넣는다", async () => {
    const result = await add([file("시타델_규칙서.pdf", "<html>"), file("사진.jpg"), file("망가진.zip"), file("윙스팬_규칙서.pdf")]);
    expect(result.broken).toEqual(["사진.jpg", "망가진.zip", "시타델_규칙서.pdf"]);
    expect(result.added.map((book) => book.gameId)).toEqual(["wingspan"]);
  });
  it("모르는 파일은 골라 준 게임으로 가고, 다시 넣어도 기억한다", async () => {
    await add([file("스캔 001.pdf")]);
    const [lost] = await db.getAll("rulebooks");
    expect(lost.gameId).toBe("");
    await assignRulebook(db, lost.id, builtInGames.find((game) => game.id === "scout")!);
    await add([file("스캔 001.pdf")]);
    expect(await db.getAll("rulebooks")).toMatchObject([{ gameId: "scout" }]);
    await removeRulebooks(db, [lost.id]);
    expect([await db.count("rulebooks"), await db.count("rulebookFiles")]).toEqual([0, 0]);
  });
  it("멈추면 그때까지 넣은 것만 남는다", async () => {
    const abort = new AbortController();
    const result = await addRulebooks(db, [file("갱스터.pdf"), file("카탄.pdf")], builtInGames, "", (done) => { if (done === 0) abort.abort(); }, abort.signal);
    expect(result).toMatchObject({ stopped: true, added: [{ gameId: "the-gang" }] });
  });
  it("저장 칸이 늘어도, 규칙서를 넣고 빼도 기록은 그대로다", async () => {
    const name = `books-old-${n}`;
    const old = await openDB(name, 3, { upgrade(database) {
      for (const store of ["records", "sessions", "customGames", "players"]) database.createObjectStore(store, { keyPath: "id" });
      for (const store of ["edits", "photos"]) database.createObjectStore(store, { keyPath: "gameId" });
    } });
    const record = { id: "r1", gameId: "catan", playedAt: "2026-12-25" };
    await old.put("records", record);
    old.close();
    const next = await openDb(name);
    await addRulebooks(next, [file("카탄_규칙서.pdf")], builtInGames, "");
    await removeRulebooks(next, (await next.getAll("rulebooks")).map((book) => book.id));
    expect(await next.getAll("records")).toEqual([record]);
  });
});
