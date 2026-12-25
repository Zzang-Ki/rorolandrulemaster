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
const info = () => document.querySelector(".menu-info")?.textContent;
const cards = () => within(document.querySelector(".cards") as HTMLElement).getAllByRole("listitem");

beforeEach(async () => {
  window.history.replaceState(null, "", "#/");
  const database = await db();
  await Promise.all([...database.objectStoreNames].map((name) => database.clear(name)));
});
afterEach(cleanup);

it("홈에 보유 게임 56개가 나오고, 조건을 누르는 즉시 줄어든다", async () => {
  render(<App />);
  expect(await screen.findByRole("heading", { name: "게임 56개" })).toBeTruthy();
  await press("12명");
  const names = cards().map((card) => card.textContent);
  expect(names.some((name) => name?.includes("사보타지"))).toBe(true);
  expect(names.some((name) => name?.includes("스플렌더"))).toBe(false);
  await press("조건 지우기");
  expect(cards()).toHaveLength(56);
});

it("인원을 모르는 게임은 조건에 걸리면 빼고, 뺐다고 알려 준다", async () => {
  await (await db()).put("customGames", { id: "c1", name: "우리집 게임", createdAt: "2026-12-25", updatedAt: "2026-12-25" });
  render(<App />);
  await press("12명");
  expect(screen.getByText(/정보가 없어서 뺀 게임: .*우리집 게임/)).toBeTruthy();
});

it("맞는 게임이 없으면 풀 조건을 알려 주고, 누르면 바로 나온다", async () => {
  render(<App />);
  await press("12명");
  await press("난이도 6, 아주 어려움");
  expect(await screen.findByText("조건에 맞는 게임이 없어요")).toBeTruthy();
  await press(/난이도 풀기/);
  expect(cards().length).toBeGreaterThan(0);
});

it("추천받기: 인원을 먼저 묻고 최대 3개를 이유와 함께 보여 준다", async () => {
  render(<App />);
  await press("추천받기");
  const dialog = await screen.findByRole("dialog", { name: "몇 명이서 해요?" });
  await user.click(within(dialog).getByRole("button", { name: "4명" }));
  const picks = document.querySelectorAll(".pick");
  expect(picks).toHaveLength(3);
  for (const pick of picks) expect(pick.textContent).toContain("4명이 하기 딱 좋은 게임이에요");
});

it("준비 중인 게임: 날짜를 적고 되돌릴 수 있다", async () => {
  render(<App />);
  await press(/스카우트/);
  expect(window.location.hash).toBe("#/game/scout");
  expect(await screen.findByText("아직 준비 중이에요")).toBeTruthy();
  expect(screen.queryByRole("button", { name: /게임 시작/ })).toBeNull();
  await press(/오늘 이 게임 했어요/);
  await waitFor(async () => expect(await (await db()).count("records")).toBe(1));
  await press("되돌리기");
  await waitFor(async () => expect(await (await db()).count("records")).toBe(0));
});

it("게임 정보를 고치면 저장되고, 처음 값으로 되돌릴 수 있다", async () => {
  window.history.replaceState(null, "", "#/game/avalon");
  render(<App />);
  await waitFor(() => expect(info()).toContain("5~10명"));
  await press("정보 고치기");
  await press("최소 인원 늘리기");
  await press("저장");
  await waitFor(() => expect(info()).toContain("6~10명"));
  expect((await (await db()).get("edits", "avalon"))?.players).toEqual({ min: 6, max: 10 });
  await press("정보 고치기");
  await press("처음 값으로");
  await waitFor(() => expect(info()).toContain("5~10명"));
});

it("목록에 없는 게임을 추가하면 준비 중으로 들어간다", async () => {
  window.history.replaceState(null, "", "#/settings");
  render(<App />);
  const box = await screen.findByRole("textbox", { name: "게임 이름" });
  await user.type(box, "윙스팬");
  expect((screen.getByRole("button", { name: "추가하기" }) as HTMLButtonElement).disabled).toBe(true);
  await user.clear(box);
  await user.type(box, "우리집 게임");
  await press("추가하기");
  expect(await screen.findByRole("heading", { name: "우리집 게임" })).toBeTruthy();
  expect(info()).toContain("인원 모름");
});

// ───────── 전용 화면이 있는 게임의 공통 흐름 (가짜 게임으로 확인) ─────────

const game: Game = {
  id: "fake", name: "가짜 게임", players: { min: 2, max: 4 }, playersSource: { from: "official" }, time: null,
  timeSource: { from: "unchecked" }, bestPlayers: [], difficulty: 1, genres: ["카드"], ready: true, custom: false,
};
function Fake() {
  const route = parseRoute(useHash());
  return route.page === "game" ? <GameLayers game={game} module={fakeGame as unknown as GameModule} route={route} /> : <p>홈</p>;
}
const open = (hash: string) => {
  window.history.replaceState(null, "", hash);
  return render(<StoreProvider><Fake /></StoreProvider>);
};
const addPlayer = async (name: string) => {
  await user.type(await screen.findByRole("textbox", { name: "새 이름" }), name);
  await press("추가");
};

it("세팅: 인원과 확장판에 맞는 것만, 선 플레이어는 마지막에", async () => {
  open("#/game/fake/setup");
  await press("3명");
  expect(screen.getAllByRole("checkbox").map((step) => step.textContent)).toEqual(["가운데에 판을 펼쳐요", "한 명씩 카드를 나눠 가져요카드 9", "가장 어린 사람부터 해요"]);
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
  expect(await screen.findByText("우승")).toBeTruthy();
  const database = await db();
  expect(await database.count("sessions")).toBe(0);
  const [record] = await database.getAll("records");
  expect(record.players.map((player) => player.name)).toEqual(["가영", "나영"]);
  expect(record.summary?.standings[0]).toMatchObject({ rank: 1, total: 2 });
  expect(new Set(record.players.map((player) => player.color)).size).toBe(2);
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
  expect(screen.getByText(/딴 수 합계 2 \/ 1 · 1승 많아요/)).toBeTruthy();
  await press("다영 딴 수 줄이기");
  expect(screen.getByText(/딴 수 합계 1 \/ 1 ✓/)).toBeTruthy();
  await press("가영 보너스");
  await press("검정 14 +20 늘리기");
  expect((screen.getByRole("button", { name: "검정 14 +20 늘리기" }) as HTMLButtonElement).disabled).toBe(true);
  await press("닫기");
  await press("2라운드로");
  const total = (name: string) => screen.getByLabelText(`${name} 총점`).textContent;
  expect([total("가영"), total("나영"), total("다영")]).toEqual(["40", "10", "−10"]);

  // 끝난 1라운드 고치기
  await press("1라운드 고치기");
  await press("나영 딴 수 늘리기");
  await press("가영 딴 수 줄이기");
  await press("다 고쳤어요");
  expect([total("가영"), total("나영"), total("다영")]).toEqual(["−10", "−10", "−10"]);
  await press(/되돌리기/);
  expect(total("가영")).toBe("40");

  await press("FAQ");
  expect(screen.getByText("쪽수는 공식 영어 룰북(2021년) 기준이에요")).toBeTruthy();
  await user.click(screen.getAllByRole("button", { name: "뒤로" }).at(-1)!);
  await waitFor(() => expect(window.location.hash).toBe("#/game/skull-king/play"));
  await press("여기까지만 하고 끝내기");
  expect(await screen.findAllByText("우승")).toHaveLength(1);
  const [record] = await (await db()).getAll("records");
  expect(record.gameName).toBe("스컬킹");
  expect(record.summary!.breakdown.map((row) => row.label)).toEqual(["예측 점수", "보너스", "1라운드"]);
});
