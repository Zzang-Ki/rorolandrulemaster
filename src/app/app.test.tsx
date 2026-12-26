// @vitest-environment jsdom
import "fake-indexeddb/auto";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { db } from "../core/db";
import type { Game } from "../core/library";
import { parseRoute } from "../core/route";
import type { GameModule } from "../games/types";
import { GameLayers } from "../pages/GamePages";
import { fakeGame } from "../test/fakeGame";
import { App } from "./App";
import { useHash } from "./nav";
import { StoreProvider } from "./store";

HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) { this.open = true; };
HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) { this.open = false; };

const user = userEvent.setup();
const press = async (name: string | RegExp) => user.click(await screen.findByRole("button", { name }));
const text = () => document.querySelector(".layer:not([hidden])")?.textContent ?? "";
const cards = () => [...document.querySelectorAll(".cards li")];
const records = async () => (await db()).getAll("records");

const addPlayer = async (name: string) => {
  const box = screen.queryByRole("textbox", { name: "새 이름" });
  if (!box && screen.queryByRole("button", { name: "새 이름" })) await press("새 이름");
  await user.type(await screen.findByRole("textbox", { name: "새 이름" }), name);
  await press("추가");
};

beforeEach(async () => {
  localStorage.clear();
  window.history.replaceState(null, "", "#/");
  const database = await db();
  await Promise.all([...database.objectStoreNames].map((name) => database.clear(name)));
});
afterEach(cleanup);

// ───────── 로비 ─────────

it("로비에 56개가 나오고, 인원을 누르는 즉시 줄어든다", async () => {
  render(<App />);
  expect(await screen.findByRole("heading", { name: "게임 목록 56개" })).toBeTruthy();
  await press("9명 이상");
  const names = cards().map((card) => card.textContent);
  expect(names.some((name) => name?.includes("사보타지"))).toBe(true);
  expect(names.some((name) => name?.includes("스플렌더"))).toBe(false);
  await press("모두 지우기");
  expect(cards()).toHaveLength(56);
});

it("플레이 타임, 난이도, 장르는 펼쳐서 고른다", async () => {
  render(<App />);
  await press(/^플레이 타임/);
  await press(/^30분 이하/);
  expect(screen.queryByRole("button", { name: /^45분 이하/ })).toBeNull(); // 하나 고르면 닫힌다
  await press("난이도");
  await press("난이도 1, 식은 죽 먹기");
  await press("난이도 2, 가벼운 몸풀기");
  expect(screen.getByRole("button", { name: "난이도 1, 2" })).toBeTruthy();
  await press("장르");
  await press(/^파티/);
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("button", { name: /^협력/ })).toBeNull();
  const shown = cards().length;
  expect(shown).toBeGreaterThan(0);
  for (const card of cards()) expect(card.textContent).toContain("파티");
});

it("이름으로 찾고, 차례를 바꾼다", async () => {
  render(<App />);
  await user.type(await screen.findByRole("searchbox", { name: "게임 찾기" }), "킹도");
  expect(cards().map((card) => card.querySelector(".card-name")?.textContent)).toEqual(["킹도미노", "킹도미노: 거인의 시대"]);
  await user.clear(screen.getByRole("searchbox", { name: "게임 찾기" }));
  await press(/가나다순/);
  await press("쉬운 순");
  expect(cards()[0].querySelector(".level")?.textContent).toBe("1");
});

it("인원을 모르는 게임은 조건에 걸리면 빼고, 뺐다고 알려 준다", async () => {
  await (await db()).put("customGames", { id: "c1", name: "우리집 게임", createdAt: "2026-12-25", updatedAt: "2026-12-25" });
  render(<App />);
  await press("9명 이상");
  expect(screen.getByText(/정보가 없어서 뺀 게임: .*우리집 게임/)).toBeTruthy();
});

it("맞는 게임이 없으면 풀 조건을 알려 주고, 누르면 바로 나온다", async () => {
  render(<App />);
  await press("9명 이상");
  await press("난이도");
  await press("난이도 1, 식은 죽 먹기");
  await press("장르");
  await press(/^파티/);
  await press("1명");
  expect(await screen.findByText("조건에 맞는 게임이 없어요")).toBeTruthy();
  await press("인원 풀기");
  expect(cards().length).toBeGreaterThan(0);
});

// ───────── 게임 화면과 결과 기록 ─────────

it("게임 화면: 규칙서는 있을 때만, 첫 판 전에는 빈 전적", async () => {
  window.history.replaceState(null, "", "#/game/red-room");
  render(<App />);
  expect(await screen.findByRole("heading", { name: "레드 룸" })).toBeTruthy();
  expect(text()).toContain("2~6명");
  expect(text()).toContain("15~30분");
  expect(screen.queryByRole("link", { name: "규칙서" })).toBeNull();
  expect(screen.getByText("아직 전적이 없어요")).toBeTruthy();
  await press("초기 세팅");
  expect(await screen.findByText("초기 세팅은 준비 중이에요")).toBeTruthy();
  await press("결과 기록");
  expect(window.location.hash).toBe("#/game/red-room/log");
});

it("점수로 적기: 숫자판으로 적고 저장하면 최근 전적에 등수와 점수가 나온다", async () => {
  window.history.replaceState(null, "", "#/game/splendor/log");
  render(<App />);
  const save = () => screen.getByRole("button", { name: "저장" }) as HTMLButtonElement;
  for (const name of ["가영", "나영", "다영"]) await addPlayer(name);
  expect(save().disabled).toBe(true);
  for (const key of ["1", "1"]) await press(key);
  await press("나영 점수");
  for (const key of ["1", "7"]) await press(key);
  await press("다영 점수");
  await user.click(document.body);
  await user.keyboard("15{Backspace}4");
  expect(screen.getByRole("button", { name: "다영 점수" }).textContent).toContain("2등14");
  await press("저장");
  expect(await screen.findByRole("heading", { name: "나영이 이겼어요!" })).toBeTruthy();
  await press("로비로");
  await press(/^스플렌더/);
  const row = document.querySelector(".play-row")!;
  expect([...row.querySelectorAll(".place")].map((one) => one.textContent)).toEqual(["1등나영17점", "2등다영14점", "3등가영11점"]);
  const [record] = await records();
  expect(record).toMatchObject({ kind: "log", gameName: "스플렌더", log: { type: "high", scores: { [record.players[1].id]: 17 } } });
  expect(record.players.every((player) => !("color" in player))).toBe(true);
  // 다시 열어 고치기
  await user.click(row);
  await press("고치기");
  await press("가영 점수");
  for (const key of ["2", "0"]) await press(key);
  await press("저장");
  await waitFor(() => expect(document.querySelector(".place")?.textContent).toBe("1등가영20점"));
  expect(await records()).toHaveLength(1);
  // 지웠다가 되돌리기
  await user.click(document.querySelector(".play-row")!);
  await press("기록 지우기");
  await waitFor(async () => expect(await records()).toHaveLength(0));
  await press("되돌리기");
  await waitFor(async () => expect(await records()).toHaveLength(1));
});

it("1등이 같은 점수면 이긴 사람을 고를 수 있고, 한 판 더는 같은 사람으로 시작한다", async () => {
  window.history.replaceState(null, "", "#/game/dominion/log");
  render(<App />);
  for (const name of ["가영", "나영"]) await addPlayer(name);
  for (const key of ["3", "0"]) await press(key);
  await press("나영 점수");
  for (const key of ["3", "0"]) await press(key);
  const tie = document.querySelector(".tie") as HTMLElement;
  await user.click(within(tie).getByRole("button", { name: "나영" }));
  await press("저장");
  expect(await screen.findByRole("heading", { name: "나영이 이겼어요!" })).toBeTruthy();
  await press("한 판 더");
  expect(screen.getByRole("button", { name: "나영 점수" }).textContent).toBe("나영");
});

it("이긴 사람만 적는 게임: 한 명만 골라진다", async () => {
  window.history.replaceState(null, "", "#/game/red-room/log");
  render(<App />);
  for (const name of ["가영", "나영", "다영"]) await addPlayer(name);
  const picks = document.querySelector(".picks") as HTMLElement;
  await user.click(within(picks).getByRole("button", { name: "가영" }));
  await user.click(within(picks).getByRole("button", { name: "다영" }));
  await press("저장");
  expect(await screen.findByRole("heading", { name: "다영이 이겼어요!" })).toBeTruthy();
  expect((await records())[0].log?.picked).toHaveLength(1);
});

it("순서를 적는 게임은 마지막 한 명이 저절로 채워지고, 다 같이 하는 게임은 결과만 고른다", async () => {
  window.history.replaceState(null, "", "#/game/great-dalmuti/log");
  const view = render(<App />);
  for (const name of ["가영", "나영", "다영"]) await addPlayer(name);
  const picks = document.querySelector(".picks") as HTMLElement;
  await user.click(within(picks).getByRole("button", { name: "나영" }));
  await user.click(within(picks).getByRole("button", { name: "가영" }));
  await press("저장");
  expect(await screen.findByRole("heading", { name: "나영이 이겼어요!" })).toBeTruthy();
  const [first] = await records();
  expect(first.log?.order?.map((id) => first.players.find((one) => one.id === id)!.name)).toEqual(["나영", "가영", "다영"]);
  view.unmount();
  // 다른 게임에서 한 사람은 나오지 않는다
  window.history.replaceState(null, "", "#/game/spirit-island/log");
  render(<App />);
  await screen.findByRole("textbox", { name: "새 이름" });
  expect(screen.queryByRole("button", { name: "가영" })).toBeNull();
  await addPlayer("가영");
  expect(screen.getByRole("textbox", { name: "새 이름" })).toBeTruthy(); // 여러 명을 이어서 적는다
  await addPlayer("라영");
  await press("졌어요");
  await press("저장");
  expect(await screen.findByRole("heading", { name: "이번에는 졌어요" })).toBeTruthy();
  expect((await records()).find((one) => one.gameId === "spirit-island")?.players).toHaveLength(2);
});

it("이름은 게임마다 따로 있고, 고치면 그 게임의 전적도 바뀌고, 빼도 전적은 남는다", async () => {
  const at = "2026-11-01T03:00:00.000Z";
  const old = (id: string, gameId: string, names: string[]) => ({
    id, gameId, gameName: gameId, kind: "log" as const, playedAt: at, updatedAt: at, options: [],
    players: names.map((name) => ({ id: `id-${name}`, name })), log: { type: "winner" as const, picked: [`id-${names[0]}`] },
  });
  const database = await db();
  await database.put("records", { ...old("r1", "red-room", ["가영", "나영"]), details: [{ label: "역할", text: "보안관 가영 / 무법자 나영" }] });
  await database.put("records", old("r2", "scout", ["가영", "다영"]));
  window.history.replaceState(null, "", "#/game/red-room/log");
  render(<App />);
  const names = () => [...document.querySelectorAll(".people-names .chip")].map((one) => one.textContent);
  await screen.findByRole("button", { name: "가영" });
  expect(names()).toEqual(["가영", "나영"]);
  await press("가영");
  await press("이름 고치기·빼기");
  // 이미 있는 이름으로는 못 바꾼다
  await press("가영 이름 고치기");
  const box = () => screen.getByRole("textbox", { name: "가영의 새 이름" });
  await user.clear(box());
  await user.type(box(), "나영{Enter}");
  expect(screen.getByText("이미 있는 이름이에요")).toBeTruthy();
  await user.clear(box());
  await user.type(box(), "라영{Enter}");
  await waitFor(async () => expect((await database.get("records", "r1"))!.players[0].name).toBe("라영"));
  expect((await database.get("records", "r1"))!.details![0].text).toBe("보안관 라영 / 무법자 나영");
  expect((await database.get("records", "r2"))!.players[0].name).toBe("가영");
  // 빼기와 되돌리기
  await press("나영 빼기");
  await waitFor(async () => expect((await database.get("rosters", "red-room"))!.people.map((one) => one.name)).toEqual(["라영"]));
  await press("되돌리기");
  await waitFor(async () => expect((await database.get("rosters", "red-room"))!.people.map((one) => one.name)).toEqual(["라영", "나영"]));
  await press("나영 빼기");
  await press("다 고쳤어요");
  expect(names()).toEqual(["라영"]);
  expect((await screen.findAllByRole("button", { name: "라영" }))[0].getAttribute("aria-pressed")).toBe("true"); // 고르던 것은 그대로
  expect((await database.get("records", "r1"))!.players).toHaveLength(2);
});

it("예전 버전의 기록도 최근 전적에 나오고, 5판까지만 보인다", async () => {
  const database = await db();
  const players = [{ id: "a", name: "가영", color: "red" }, { id: "b", name: "나영", color: "blue" }];
  for (let day = 1; day <= 7; day++) {
    const at = `2026-11-0${day}T03:00:00.000Z`;
    await database.put("records", {
      id: `r${day}`, gameId: "skull-king", gameName: "스컬킹", kind: "score", playedAt: at, updatedAt: at, players, options: [],
      summary: { standings: [{ playerId: "b", rank: 1, total: 100 + day }, { playerId: "a", rank: 2, total: -20 }], breakdown: [{ label: "예측 점수", values: { a: -20, b: 100 + day } }] },
    });
  }
  await database.put("records", { id: "d", gameId: "scout", gameName: "스카우트", kind: "played", playedAt: "2026-11-01T03:00:00.000Z", updatedAt: "2026-11-01T03:00:00.000Z", players: [], options: [] });
  window.history.replaceState(null, "", "#/game/skull-king");
  const view = render(<App />);
  await screen.findByRole("heading", { name: "스컬킹" });
  const rows = [...document.querySelectorAll(".play-row")];
  expect(rows).toHaveLength(5);
  expect(rows[0].textContent).toContain("11월 7일");
  expect([...rows[0].querySelectorAll(".place")].map((one) => one.textContent)).toEqual(["1등나영107점", "2등가영−20점"]);
  await press("기록 확인");
  await waitFor(() => expect(document.querySelectorAll(".play-row")).toHaveLength(7));
  view.unmount();
  window.history.replaceState(null, "", "#/game/scout");
  render(<App />);
  expect(await screen.findByText("날짜만 적은 기록")).toBeTruthy();
});

it("예전에 앱에서 고친 정보는 그대로 보이고, 설정에서 처음 값으로 돌리거나 되살릴 수 있다", async () => {
  await (await db()).put("edits", { gameId: "avalon", players: { min: 6, max: 10 }, updatedAt: "2026-12-25" });
  window.history.replaceState(null, "", "#/game/avalon");
  render(<App />);
  await waitFor(() => expect(text()).toContain("6~10명"));
  expect(screen.queryByRole("button", { name: "더보기" })).toBeNull();
  await press("설정");
  await press("처음 값으로");
  await waitFor(async () => expect(await (await db()).count("edits")).toBe(0));
  await press("되돌리기");
  await waitFor(async () => expect(await (await db()).count("edits")).toBe(1));
});

// ───────── 맨 위 줄 ─────────

it("게임 안에서도 다른 게임을 찾아가고, 로비 버튼과 로고는 늘 로비로 간다", async () => {
  window.history.replaceState(null, "", "#/game/red-room");
  render(<App />);
  await screen.findByRole("heading", { name: "레드 룸" });
  await user.type(screen.getByRole("searchbox", { name: "게임 찾기" }), "아발");
  await user.click(within(document.querySelector(".finder-panel") as HTMLElement).getByRole("button", { name: "아발론" }));
  expect(await screen.findByRole("heading", { name: "아발론" })).toBeTruthy();
  await press("로비");
  await waitFor(() => expect(window.location.hash).toBe("#/"));
  expect(cards()).toHaveLength(56);
  // 여러 개가 나오면 로비에서 모두 본다
  await press(/^레드 룸/);
  await user.type(screen.getByRole("searchbox", { name: "게임 찾기" }), "킹도{Enter}");
  await waitFor(() => expect(window.location.hash).toBe("#/"));
  expect(cards()).toHaveLength(2);
  await press("설정");
  await press("로로랜드 룰마, 홈으로");
  expect(window.location.hash).toBe("#/");
  expect(cards()).toHaveLength(56);
});

it("한 판을 적다가 다른 화면에 다녀와도 이어서 적고, 처음부터 다시 적을 수도 있다", async () => {
  window.history.replaceState(null, "", "#/game/red-cathedral/log");
  render(<App />);
  for (const name of ["가영", "나영"]) await addPlayer(name);
  for (const key of ["1", "5"]) await press(key);
  await press("설정");
  expect(await screen.findByRole("heading", { name: "설정" })).toBeTruthy();
  await press("로로랜드 룰마, 홈으로");
  await press(/^붉은 대성당/);
  await press("결과 기록");
  expect((await screen.findByRole("button", { name: "가영 점수" })).textContent).toContain("15");
  await press("나영 점수");
  await press("9");
  await press("저장");
  expect(await screen.findByRole("heading", { name: "가영이 이겼어요!" })).toBeTruthy();
  await press("한 판 더");
  expect(screen.getByRole("button", { name: "가영 점수" }).textContent).toBe("가영");
  await press("7");
  await press("뒤로");
  await press("결과 기록");
  await press("처음부터 적기");
  expect(screen.getByRole("button", { name: "가영 점수" }).textContent).toBe("가영");
});

it("필터는 맨 위에 있고, 바꿀 때마다 목록이 처음으로 올라간다", async () => {
  render(<App />);
  await screen.findByRole("heading", { name: "게임 목록 56개" });
  const lobby = document.querySelector(".lobby")!;
  lobby.scrollTop = 500;
  await press("4명");
  expect(lobby.scrollTop).toBe(0);
  lobby.scrollTop = 500;
  await press(/가나다순/);
  await press("짧은 순");
  expect(lobby.scrollTop).toBe(0);
});

it("목록에 없는 게임을 추가하면 바로 한 판을 적을 수 있고, 다시 뺄 수 있다", async () => {
  window.history.replaceState(null, "", "#/settings");
  render(<App />);
  const box = await screen.findByRole("textbox", { name: "게임 이름" });
  await user.type(box, "윙스팬");
  expect((screen.getByRole("button", { name: "추가하기" }) as HTMLButtonElement).disabled).toBe(true);
  await user.clear(box);
  await user.type(box, "우리집 게임");
  await press("추가하기");
  expect(await screen.findByRole("heading", { name: "우리집 게임" })).toBeTruthy();
  await press("결과 기록");
  await press("이긴 사람만 적기");
  await press("뒤로");
  await press("설정");
  await press("우리집 게임 빼기");
  await waitFor(async () => expect(await (await db()).count("customGames")).toBe(0));
});

// ───────── 전용 화면이 있는 게임의 공통 흐름 (가짜 게임으로 확인) ─────────

const game: Game = {
  id: "fake", name: "가짜 게임", players: { min: 2, max: 4 }, playersSource: { from: "official" }, time: null,
  timeSource: { from: "unchecked" }, bestPlayers: [], difficulty: 1, genres: ["카드"], scoring: "live", ready: true, custom: false,
};
function Fake() {
  const route = parseRoute(useHash());
  return route.page === "game" ? <GameLayers game={game} module={fakeGame as unknown as GameModule} route={route} /> : <p>홈</p>;
}
const open = (hash: string) => {
  window.history.replaceState(null, "", hash);
  return render(<StoreProvider><Fake /></StoreProvider>);
};

it("세팅: 인원과 확장판에 맞는 것만, 선 플레이어는 마지막에", async () => {
  open("#/game/fake/setup");
  await press("3명");
  expect(screen.getAllByRole("checkbox").map((step) => step.querySelector(".step-text")!.textContent)).toEqual(["가운데에 판을 펼쳐요", "한 명씩 카드를 나눠 가져요", "가장 어린 사람부터 해요"]);
  const deal = screen.getByRole("checkbox", { name: /나눠 가져요/ });
  expect(deal.textContent).toContain("카드9");
  expect(deal.textContent).toContain("인원마다 달라요");
  expect(screen.getByRole("checkbox", { name: /판을 펼쳐요/ }).textContent).not.toContain("인원마다 달라요");
  await press("확장 카드");
  expect(screen.getAllByRole("checkbox")).toHaveLength(4);
  for (const step of screen.getAllByRole("checkbox")) await user.click(step);
  await press("세팅 끝! 게임 시작하기");
  expect(window.location.hash).toBe("#/game/fake/play");
  expect((await screen.findByRole("button", { name: "확장 카드" })).getAttribute("aria-pressed")).toBe("true");
});

it("게임: 입력이 바로 저장되고, FAQ를 보고 와도 그대로, 껐다 켜도 이어진다", async () => {
  const first = open("#/game/fake/play");
  await addPlayer("가영");
  expect((screen.getByRole("button", { name: "시작하기" }) as HTMLButtonElement).disabled).toBe(true);
  await addPlayer("나영");
  await press("시작하기");
  await press("가영 0");
  await press("가영 1");
  await press("나영 0");
  await press(/되돌리기/);
  expect(screen.getByRole("button", { name: "나영 0" })).toBeTruthy();

  await press("FAQ");
  expect(window.location.hash).toBe("#/game/fake/play/faq");
  expect(screen.getAllByRole("heading", { level: 2 })[0].textContent).toBe("에러플 주의");
  await press("동점이면 어떻게 해요?");
  expect(screen.getByText("룰북 7쪽")).toBeTruthy();
  window.history.replaceState(null, "", "#/game/fake/play");
  window.dispatchEvent(new HashChangeEvent("hashchange"));
  expect(await screen.findByRole("button", { name: "가영 2" })).toBeTruthy();

  await waitFor(async () => expect((await (await db()).getAll("sessions"))[0].past).toHaveLength(2));
  first.unmount();
  open("#/game/fake/play");
  expect(await screen.findByRole("button", { name: "가영 2" })).toBeTruthy();
  await press("끝내기");
  expect(await screen.findByRole("heading", { name: "가영이 이겼어요!" })).toBeTruthy();
  const database = await db();
  expect(await database.count("sessions")).toBe(0);
  const [record] = await database.getAll("records");
  expect(record.players.map((player) => player.name)).toEqual(["가영", "나영"]);
  expect(record.summary?.standings[0]).toMatchObject({ rank: 1, total: 2 });
});

it("그만둔 판을 되돌리면 그대로 살아난다", async () => {
  open("#/game/fake/play");
  await addPlayer("가");
  await addPlayer("나");
  await press("시작하기");
  await press("가 0");
  await press("이 판 그만두기");
  await waitFor(async () => expect(await (await db()).count("sessions")).toBe(0));
  await press("되돌리기");
  expect(await screen.findByRole("button", { name: "가 1" })).toBeTruthy();
  await waitFor(async () => expect(await (await db()).count("sessions")).toBe(1));
});

it("게임 중에는 화면 꺼짐을 막고, 나가면 푼다", async () => {
  const release = vi.fn(async () => {});
  const request = vi.fn(async () => ({ release }));
  Object.defineProperty(navigator, "wakeLock", { value: { request }, configurable: true });
  const view = open("#/game/fake/play");
  await addPlayer("가");
  await addPlayer("나");
  expect(request).not.toHaveBeenCalled();
  await press("시작하기");
  await waitFor(() => expect(request).toHaveBeenCalledWith("screen"));
  view.unmount();
  await waitFor(() => expect(release).toHaveBeenCalled());
});

// ───────── 스컬킹: 목록에서 결과까지 진짜 화면으로 ─────────

it("스컬킹: 시작해서 한 라운드를 적고, 고치고, 끝내면 기록에 남는다", async () => {
  render(<App />);
  await press(/스컬킹/);
  await press(/게임 시작/);
  for (const name of ["가영", "나영", "다영"]) await addPlayer(name);
  await press("시작하기");
  const next = async () => (await screen.findByRole("button", { name: "딴 수 적기" })) as HTMLButtonElement;
  expect((await next()).disabled).toBe(true);
  await press("가영 예측 1");
  await press("나영 예측 0");
  await press("다영 예측 1");
  await user.click(await next());
  expect(screen.getByText(/딴 수를 모두 더하면 2, 1승 많아요/)).toBeTruthy();
  await press("다영 딴 수 줄이기");
  expect(screen.getByText(/딴 수를 모두 더하면 1, 딱 맞아요/)).toBeTruthy();
  await press("가영 보너스");
  await press("검정 14 +20 늘리기");
  expect((screen.getByRole("button", { name: "검정 14 +20 늘리기" }) as HTMLButtonElement).disabled).toBe(true);
  await user.click(screen.getAllByRole("button", { name: "닫기" }).at(-1)!);
  await press("2라운드로");
  const total = (name: string) => screen.getByLabelText(`${name} 총점`).textContent;
  expect([total("가영"), total("나영"), total("다영")]).toEqual(["40점", "10점", "−10점"]);

  // 끝난 1라운드 고치기
  await press("1라운드 고치기");
  await press("나영 딴 수 늘리기");
  await press("가영 딴 수 줄이기");
  await press("다 고쳤어요");
  expect([total("가영"), total("나영"), total("다영")]).toEqual(["−10점", "−10점", "−10점"]);
  await press(/되돌리기/);
  expect(total("가영")).toBe("40점");

  await press("FAQ");
  expect(screen.getByText("쪽수는 공식 영어 룰북(2021년) 기준이에요")).toBeTruthy();
  await user.click(screen.getAllByRole("button", { name: "뒤로" }).at(-1)!);
  await waitFor(() => expect(window.location.hash).toBe("#/game/skull-king/play"));
  await press("여기까지만 하고 끝내기");
  expect(await screen.findByRole("heading", { name: "가영이 이겼어요!" })).toBeTruthy();
  await press("점수표");
  expect(within(await screen.findByRole("table", { name: "점수표" })).getByText("보너스")).toBeTruthy();
  const [record] = await (await db()).getAll("records");
  expect(record.gameName).toBe("스컬킹");
  expect(record.summary!.breakdown.map((row) => row.label)).toEqual(["예측 점수", "보너스", "1라운드"]);
});

// ───────── 규칙서 ─────────

vi.mock("../core/pdf", () => ({
  openPdf: async () => ({ doc: { numPages: 3, getPage: async () => new Promise(() => {}) }, ratios: [1.4, 1.4, 1.4], close: () => {} }),
}));

it("규칙서를 넣으면 버튼이 앱 안의 한글 규칙서를 열고, 기록은 그대로다", async () => {
  vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} });
  const pdf = (name: string) => {
    const one = new File(["%PDF-1.7"], name, { type: "application/pdf" });
    one.arrayBuffer ??= async () => new TextEncoder().encode("%PDF-1.7").buffer; // jsdom에는 없다
    return one;
  };
  await (await db()).put("records", { id: "r1", gameId: "the-gang", gameName: "갱스터", kind: "played", playedAt: "2026-12-25", updatedAt: "2026-12-25", players: [], options: [] } as never);
  window.history.replaceState(null, "", "#/game/the-gang");
  render(<App />);
  expect((await screen.findByRole("link", { name: "영문 규칙서" })).getAttribute("href")).toContain("TheGang");

  window.location.hash = "#/settings";
  await user.upload(await screen.findByLabelText("규칙서 넣기", { selector: "input" }), [pdf("갱스터_규칙서.pdf"), pdf("테라포밍_마스_규칙서.pdf"), pdf("테라포밍_마스_서곡_규칙서.pdf"), pdf("스캔.pdf")]);
  expect(await screen.findByRole("heading", { name: "규칙서 4개를 넣었어요" })).toBeTruthy();
  expect(screen.getByText("게임 2종의 규칙서가 이제 한글로 열려요")).toBeTruthy();
  await user.selectOptions(screen.getAllByRole("combobox", { name: "스캔.pdf의 게임" })[0], "스카우트");
  expect(await screen.findByText("게임 3종의 규칙서가 이제 한글로 열려요")).toBeTruthy();
  await waitFor(() => expect(screen.queryByRole("combobox")).toBeNull());
  await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "닫기" }));
  expect(screen.getByText(/게임 3종, 파일 4개/)).toBeTruthy();

  window.location.hash = "#/game/the-gang";
  await press("규칙서");
  expect(await screen.findByText("1 / 3쪽")).toBeTruthy();
  expect(screen.queryByRole("button", { name: "서곡" })).toBeNull();

  window.location.hash = "#/game/terraforming-mars/rulebook";
  await press("서곡");
  expect(screen.getByRole("button", { name: "서곡" }).getAttribute("aria-pressed")).toBe("true");
  expect(await records()).toHaveLength(1);
});

// ───────── 설정 ─────────

it("규칙서를 모두 빼려면 한 번 더 묻고, 기록은 건드리지 않는다", async () => {
  const database = await db();
  await database.put("records", { id: "r1", gameId: "the-gang", gameName: "갱스터", kind: "played", playedAt: "2026-12-25", updatedAt: "2026-12-25", players: [], options: [] } as never);
  await database.put("rulebooks", { id: "b1", gameId: "the-gang", fileName: "갱스터_규칙서.pdf", size: 10, label: "", addedAt: "2026-12-25" } as never);
  await database.put("rulebookFiles", { id: "b1", bytes: new ArrayBuffer(8) });
  window.history.replaceState(null, "", "#/settings");
  render(<App />);
  await press("모두 빼기");
  await press("그대로 두기");
  expect(await database.count("rulebooks")).toBe(1);
  await press("모두 빼기");
  await press("모두 지우기");
  await waitFor(async () => expect(await (await db()).count("rulebookFiles")).toBe(0));
  await waitFor(() => expect(screen.queryByRole("heading", { name: "지우기" })).toBeNull());
  expect(await records()).toHaveLength(1);
});

it("설정에서 새 버전을 바로 확인할 수 있고, 못 하면 그렇다고 알려 준다", async () => {
  window.history.replaceState(null, "", "#/settings");
  render(<App />);
  expect(await screen.findByRole("heading", { name: /^버전 / })).toBeTruthy();
  await press("새 버전 확인"); // 시험 화면에는 서비스 워커가 없다
  expect(await screen.findByText(/확인하지 못했어요/)).toBeTruthy();
  expect(screen.queryByText("만든 재료")).toBeNull();
});

it("버튼 소리는 처음에 켜져 있고, 끄면 이 기기에 남는다", async () => {
  window.history.replaceState(null, "", "#/settings");
  render(<App />);
  const toggle = await screen.findByRole("switch", { name: "버튼 소리" });
  expect(toggle.getAttribute("aria-checked")).toBe("true");
  await user.click(toggle);
  expect(toggle.getAttribute("aria-checked")).toBe("false");
  expect(localStorage.getItem("rulma-sound")).toBe("off");
  await user.click(toggle);
  expect(toggle.getAttribute("aria-checked")).toBe("true");
});

// ───────── 규칙서 보관함 ─────────

it("보관함에서 돌아오면 연결되고, 규칙서를 펼치고, 연결을 끊을 수 있다", async () => {
  vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} });
  const key = "ab".repeat(32);
  vi.stubGlobal("fetch", async (url: string) => new Response(url.endsWith("list.json") ? JSON.stringify({ format: 1, books: [{ name: "갱스터_규칙서.pdf", size: 6, hash: "a", parts: ["a.pdf"] }] }) : "%PDF-a"));
  window.history.replaceState(null, "", `#store=books.example.workers.dev&key=${key}`);
  render(<App />);
  expect(await screen.findByText("규칙서 보관함과 연결됐어요")).toBeTruthy();
  expect(window.location.href).not.toContain(key);
  expect(await screen.findByText("규칙서 보관함, 게임 1종")).toBeTruthy();

  window.location.hash = "#/game/the-gang";
  await press("규칙서");
  expect(await screen.findByText("1 / 3쪽")).toBeTruthy();
  expect(await (await db()).count("rulebookFiles")).toBe(1);

  window.location.hash = "#/settings";
  expect(screen.queryByRole("button", { name: "모두 빼기" })).toBeNull(); // 직접 넣은 것은 없다
  await press("연결 끊기");
  expect(await screen.findByText("규칙서 보관함 연결 안 됨")).toBeTruthy();
  expect(await (await db()).count("rulebooks")).toBe(0);
  expect(await (await db()).count("rulebookFiles")).toBe(0);
  vi.unstubAllGlobals();
});
