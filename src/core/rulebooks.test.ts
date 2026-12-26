import "fake-indexeddb/auto";
import { openDB } from "idb";
import { describe, expect, it } from "vitest";
import { builtInGames } from "../games";
import { openDb } from "./db";
import { gameOfFile, pickRulebook, titleOfFile, type StoredRulebook } from "./rulebooks";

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
    }
  });
  it("이름이 더 긴 게임이 먼저고, 여러 게임에 걸리면 고르지 않는다", () => {
    expect(gameOfFile("킹도미노 거인의 시대.pdf", builtInGames)?.id).toBe("kingdomino-giants");
    expect(gameOfFile("킹도미노.pdf", builtInGames)?.id).toBe("kingdomino");
    expect(gameOfFile("센추리.pdf", builtInGames)).toBeNull();
    expect(gameOfFile("스캔 001.pdf", builtInGames)).toBeNull();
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

describe("저장 칸", () => {
  it("규칙서 칸이 늘어도 기록은 그대로다", async () => {
    const name = "books-old";
    const old = await openDB(name, 3, { upgrade(database) {
      for (const store of ["records", "sessions", "customGames", "players"]) database.createObjectStore(store, { keyPath: "id" });
      for (const store of ["edits", "photos"]) database.createObjectStore(store, { keyPath: "gameId" });
    } });
    const record = { id: "r1", gameId: "catan", playedAt: "2026-12-25" };
    await old.put("records", record);
    old.close();
    const next = await openDb(name);
    expect(await next.count("rulebooks")).toBe(0);
    expect(await next.getAll("records")).toEqual([record]);
  });
});
