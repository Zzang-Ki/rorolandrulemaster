// @vitest-environment jsdom
import "fake-indexeddb/auto";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { builtInGames } from "../games";
import { openDb, type Db } from "./db";
import { pickRulebook } from "./rulebooks";
import { fetchBook, savedShelf, saveShelf, shelfInHash, ShelfLocked, syncShelf } from "./shelf";

const KEY = "ab".repeat(32);
const shelf = { host: "books.example.workers.dev", key: KEY };
const encode = (text: string) => new TextEncoder().encode(text);

let n = 0;
let db: Db;
let books: { name: string; size: number; hash: string; parts: string[] }[];
const files: Record<string, string> = { "a.pdf": "%PDF-a", "b.1.part": "%PDF-", "b.2.part": "bb" };
const asked: string[] = [];

beforeEach(async () => {
  db = await openDb(`shelf-${n++}`);
  asked.length = 0;
  books = [
    { name: "갱스터_규칙서.pdf", size: 6, hash: "a", parts: ["a.pdf"] },
    { name: "정령섬 (한국어, 2025 4쇄).pdf", size: 7, hash: "b", parts: ["b.1.part", "b.2.part"] },
  ];
  vi.stubGlobal("fetch", async (url: string, init: { headers: Record<string, string> }) => {
    const path = url.replace(`https://${shelf.host}/`, "");
    asked.push(path);
    if (init.headers.authorization !== `Bearer ${KEY}`) return new Response(null, { status: 401 });
    if (path === "list.json") return new Response(JSON.stringify({ format: 1, books }));
    return files[path] ? new Response(encode(files[path])) : new Response(null, { status: 404 });
  });
});
afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});
const sync = (one = shelf) => syncShelf(db, one, builtInGames, "2026-12-26T00:00:00.000Z");

it("보관함이 돌려보낸 주소만 받아들인다", () => {
  expect(shelfInHash(`#store=${shelf.host}&key=${KEY}`)).toEqual(shelf);
  for (const bad of ["#/settings", "#store=", `#store=evil.com&key=${KEY}`, `#store=evil.com/x.workers.dev&key=${KEY}`, `#store=a@b.workers.dev&key=${KEY}`, `#store=${shelf.host}&key=짧다`, `#store=${shelf.host}`]) {
    expect(shelfInHash(bad), bad).toBeNull();
  }
  saveShelf(shelf);
  expect(savedShelf()).toEqual(shelf);
});

it("목록만 먼저 맞추고, 펼칠 때 조각을 붙여 받아 기기에 남긴다", async () => {
  await sync();
  expect(asked).toEqual(["list.json"]);
  const list = await db.getAll("rulebooks");
  expect(list.map((book) => [book.gameId, book.title, book.main]).sort()).toEqual([["spirit-island", "규칙서 (2025 4쇄)", true], ["the-gang", "규칙서", true]]);
  expect(pickRulebook("the-gang", list, undefined)?.from).toBe("device");

  const island = list.find((book) => book.gameId === "spirit-island")!;
  const seen: number[] = [];
  expect(new TextDecoder().decode(await fetchBook(db, shelf, island, (percent) => seen.push(percent)))).toBe("%PDF-bb");
  expect(seen.at(-1)).toBe(100);
  expect(new TextDecoder().decode((await db.get("rulebookFiles", island.id))!.bytes)).toBe("%PDF-bb");
});

it("바뀐 것은 새로 받고, 빠진 것은 지우고, 보관함에 없는 직접 넣은 것은 그대로 둔다", async () => {
  await sync();
  const [island, gang] = ["spirit-island", "the-gang"].map((id) => async () => (await db.getAll("rulebooks")).find((book) => book.gameId === id));
  await fetchBook(db, shelf, (await island())!);
  await sync();
  expect(await db.count("rulebookFiles")).toBe(1); // 그대로면 받아 둔 것을 쓴다
  books[1] = { ...books[1], hash: "c" };
  await sync();
  expect(await db.count("rulebookFiles")).toBe(0);

  const mine = { ...(await gang())!, shelf: undefined, size: 99 };
  await db.put("rulebooks", mine);
  await db.put("rulebookFiles", { id: mine.id, bytes: encode("%PDF-mine").buffer as ArrayBuffer });
  books = [];
  await sync();
  expect(await island()).toBeUndefined();
  expect((await gang())!.size).toBe(99);
  expect(await db.count("rulebookFiles")).toBe(1);
});

it("비밀번호가 바뀌었거나 덜 받으면 알리고, 있던 목록은 지우지 않는다", async () => {
  await sync();
  await expect(sync({ ...shelf, key: "cd".repeat(32) })).rejects.toBeInstanceOf(ShelfLocked);
  expect(await db.count("rulebooks")).toBe(2);
  const gang = (await db.getAll("rulebooks")).find((book) => book.gameId === "the-gang")!;
  await expect(fetchBook(db, shelf, { ...gang, size: 100 })).rejects.toThrow();
  expect(await db.count("rulebookFiles")).toBe(0);
});

it("예전에 직접 넣은 같은 규칙서는 다시 받지 않고, 다른 판이면 보관함 것으로 바꾼다", async () => {
  await sync();
  for (const book of await db.getAll("rulebooks")) {
    await db.put("rulebooks", { ...book, shelf: undefined, size: book.gameId === "the-gang" ? book.size : 99 });
    await db.put("rulebookFiles", { id: book.id, bytes: encode("%PDF-old").buffer as ArrayBuffer });
  }
  await sync();
  const list = await db.getAll("rulebooks");
  expect(list.every((book) => book.shelf)).toBe(true);
  expect((await db.getAll("rulebookFiles")).map((file) => file.id)).toEqual([list.find((book) => book.gameId === "the-gang")!.id]);
});
