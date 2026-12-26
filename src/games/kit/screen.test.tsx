// @vitest-environment jsdom
import "fake-indexeddb/auto";
import { cleanup, configure, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it } from "vitest";
import { App } from "../../app/App";
import { db } from "../../core/db";

HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) { this.open = true; };
HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) { this.open = false; };

// 게임 파일을 처음 불러오는 데 느린 컴퓨터에서는 1초가 넘게 걸린다
configure({ asyncUtilTimeout: 5000 });
// 요즘 크롬의 scrollIntoView는 약속(Promise)을 돌려준다. jsdom에는 이 함수가 없다.
Element.prototype.scrollIntoView = (() => Promise.resolve()) as never;
const user = userEvent.setup();
const press = async (...names: (string | RegExp)[]) => { for (const name of names) await user.click(await screen.findByRole("button", { name })); };
const button = (name: string | RegExp) => screen.getByRole("button", { name }) as HTMLButtonElement;
const status = () => document.querySelector(".kit-foot [role=status]")!.textContent;
const records = async () => (await db()).getAll("records");

const begin = async (gameId: string, count: number, ...options: string[]) => {
  window.history.replaceState(null, "", `#/game/${gameId}`);
  const view = render(<App />);
  await press(/^(게임 시작|점수 계산|결과 기록)$/);
  for (const name of ["가영", "나영", "다영", "라영", "마영", "바영", "사영"].slice(0, count)) {
    if (!screen.queryByRole("textbox", { name: "새 이름" })) await press("새 이름");
    await user.type(await screen.findByRole("textbox", { name: "새 이름" }), name);
    await press("추가");
  }
  await press(...options, /^(시작하기|점수 적기|결과 적기)$/);
  await waitFor(() => expect(document.querySelector(".kit")).toBeTruthy());
  return view;
};

beforeEach(async () => {
  localStorage.clear();
  const database = await db();
  await Promise.all([...database.objectStoreNames].map((name) => database.clear(name)));
});
afterEach(cleanup);

it("표에 적기: 숫자판으로 더하고, 껐다 켜도 이어지고, 되돌리기는 한 칸씩, 결과에 항목별 점수가 남는다", async () => {
  const view = await begin("seven-wonders", 3);
  expect(button("결과 보기").disabled).toBe(true);
  await press("가영 파란 카드", "1", "2", "더하기", "8");
  expect(button("가영 파란 카드").textContent).toBe("20");
  await press("다음 칸");
  expect(button("가영 노란 카드").getAttribute("aria-current")).toBe("true");
  await press("5", "가영 초록 카드");
  for (const part of ["컴퍼스", "컴퍼스", "톱니바퀴", "석판"]) await press(`${part} 늘리기`);
  expect(button("가영 초록 카드").textContent).toBe("2·1·113점");
  await press("나영 돈", "1", "7");
  expect(button("나영 돈").textContent).toBe("175점");
  await press("되돌리기");
  expect(button("나영 돈").textContent).toBe("");
  await press("나영 군사", "빼기", "3");
  expect(button("나영 군사").textContent).toBe("−3");

  await waitFor(async () => expect(JSON.stringify((await (await db()).getAll("sessions"))[0].state)).toContain('"military":"-3"'));
  view.unmount();
  render(<App />);
  expect((await screen.findByRole("button", { name: "가영 파란 카드" })).textContent).toBe("20");
  expect(screen.getByRole("button", { name: "초기 세팅" })).toBeTruthy();
  await press("결과 보기");
  expect(await screen.findByRole("heading", { name: "가영이 이겼어요!" })).toBeTruthy();
  const [record] = await records();
  expect(record.kind).toBe("score");
  expect(record.summary!.breakdown.map((row) => row.label)).toEqual(["군사", "파란 카드", "노란 카드", "초록 카드"]);
  expect(record.summary!.standings.map((one) => one.total)).toEqual([38, 0, -3]);
});

it("이미 적힌 칸을 다시 누르고 숫자를 누르면 새로 쓰고, 더하기를 누르면 이어 쓴다", async () => {
  await begin("wingspan", 2);
  await press("가영 새 카드", "4", "0", "나영 새 카드", "가영 새 카드", "더하기", "5");
  expect(button("가영 새 카드").textContent).toBe("45");
  await press("나영 새 카드", "가영 새 카드", "7");
  expect(button("가영 새 카드").textContent).toBe("7");
});

it("1등이 같을 때만 룰북의 동점 규칙을 물어본다", async () => {
  await begin("wingspan", 2);
  await press("가영 새 카드", "4", "0");
  expect(screen.queryByText(/1등이 같아요/)).toBeNull();
  await press("나영 새 카드", "4", "0");
  expect(screen.getByText("1등이 같아요. 남은 먹이 토큰이 많은 쪽은 누구예요?")).toBeTruthy();
  await press("나영", "결과 보기");
  expect(await screen.findByRole("heading", { name: "나영이 이겼어요!" })).toBeTruthy();
  expect(screen.getByText("동점이라 남은 먹이 토큰이 많은 쪽이 이겼어요")).toBeTruthy();
});

it("라운드마다 적기: 지난 라운드를 고치고, 끝나는 점수가 되면 알려 준다", async () => {
  await begin("flip-7", 3);
  await press("가영 받은 카드", "12", "11", "10", "9", "8", "×2");
  expect(button("가영 받은 카드").textContent).toContain("100점");
  await press("2라운드로", "나영 받은 카드", "5", "1라운드");
  expect(button("가영 받은 카드").getAttribute("aria-label")).toBe("가영 받은 카드");
  await press("가영 받은 카드", "버스트");
  expect(button("가영 받은 카드").textContent).toContain("0점");
  await press("버스트", "2라운드로 돌아가기", "가영 받은 카드", "12", "11", "10", "9", "8", "×2");
  expect(status()).toBe("200점을 넘겼어요. 이 라운드로 끝나요");
  await press("결과 보기");
  expect(await screen.findByRole("heading", { name: "가영이 이겼어요!" })).toBeTruthy();
  expect((await records())[0].summary!.breakdown.map((row) => row.label)).toEqual(["1라운드", "2라운드"]);
});

it("줄에서 바로 누르기: 빠진 답이 있으면 다음 라운드로 못 간다", async () => {
  await begin("spyfall-2", 4);
  expect(button("2라운드로").disabled).toBe(true);
  await press("스파이는 누구? 나영", "어떻게 끝났어요? 스파이를 찾아냈어요", "먼저 지목한 사람 가영");
  expect(screen.getByLabelText("가영 합계").textContent).toBe("2점");
  expect(screen.getByLabelText("나영 합계").textContent).toBe("0점");
  await press("2라운드로", "여기까지만 하고 끝내기");
  expect(await screen.findByRole("heading", { name: "가영이 이겼어요!" })).toBeTruthy();
});

it("역할 게임: 다 드러나면 누가 이겼는지 스스로 안다", async () => {
  await begin("bang", 4);
  await press("가영 역할 보안관", "나영 역할 무법자", "다영 역할 무법자", "라영 역할 배신자");
  expect(button("결과 보기").disabled).toBe(true);
  await press("가영 탈락");
  expect(status()).toBe("무법자의 승리예요");
  await press("결과 보기");
  expect(await screen.findByRole("heading", { name: "나영, 다영이 이겼어요!" })).toBeTruthy();
  expect(screen.getByText("보안관이 쓰러졌어요")).toBeTruthy();
  const [record] = await records();
  expect(record.log).toEqual({ type: "winner", picked: record.players.slice(1, 3).map((player) => player.id) });
  expect(record.summary).toBeUndefined();
  // 기록에서 다시 열어도 역할이 보이고, 결과 기록으로 고치는 버튼은 없다
  await press("로비로", /^뱅!/);
  await user.click(document.querySelector(".play-row")!);
  expect(screen.getByText(/보안관 가영/)).toBeTruthy();
  expect(screen.queryByRole("button", { name: "고치기" })).toBeNull();
});

it("팀 게임: 이름을 누르면 팀이 바뀌고, 이긴 팀 사람들이 모두 승리로 남는다", async () => {
  await begin("decrypto", 4);
  const teams = screen.getByRole("region", { name: "팀 나누기" });
  expect(teams.textContent).toContain("흰색 팀가영다영검은색 팀나영라영");
  await user.click(within(teams).getByRole("button", { name: "다영" }));
  await user.click(within(teams).getByRole("button", { name: "나영" }));
  await press("흰색 팀 해독 토큰 늘리기", "흰색 팀 해독 토큰 늘리기", "결과 보기");
  expect(await screen.findByRole("heading", { name: "가영, 나영이 이겼어요!" })).toBeTruthy();
});

it("다 같이 하는 게임: 점수까지 결과에 남는다", async () => {
  await begin("spirit-island", 2);
  await press("결과", "승리", "난이도", "4", "덱에 남은 침략자 카드", "3");
  expect(status()).toBe("이겼어요. 점수는 36점이에요");
  await press("결과 보기");
  expect(await screen.findByRole("heading", { name: "다 같이 이겼어요!" })).toBeTruthy();
  expect(screen.getByText("36점")).toBeTruthy();
});

it("전용 점수판이 생기기 전에 결과 기록으로 적은 기록은 그대로 보이고 고칠 수도 있다", async () => {
  const at = "2026-12-25T12:00:00.000Z";
  await (await db()).put("records", {
    id: "old", gameId: "splendor", gameName: "스플렌더", kind: "log", playedAt: at, updatedAt: at, options: [],
    players: [{ id: "a", name: "가영" }, { id: "b", name: "나영" }], log: { type: "high", scores: { a: 15, b: 12 } },
  });
  window.history.replaceState(null, "", "#/game/splendor");
  render(<App />);
  expect(await screen.findByRole("button", { name: "점수 계산" })).toBeTruthy();
  expect([...document.querySelectorAll(".place")].map((one) => one.textContent)).toEqual(["1등가영15점", "2등나영12점"]);
  await user.click(document.querySelector(".play-row")!);
  await press("고치기", "나영 점수", "1", "8", "저장");
  await waitFor(() => expect(document.querySelector(".place")?.textContent).toBe("1등나영18점"));
});

it("버튼 이름은 적는 때에 따라 다르고, 적다 만 판도 거기에 맞게 부른다", async () => {
  await begin("wingspan", 2);
  expect(document.querySelector(".page-head")!.textContent).toContain("점수 계산");
  await press("뒤로");
  expect(await screen.findByRole("button", { name: "이어 적기" })).toBeTruthy();
  await press("로비", "윙스팬 이어 적기", "적던 것 지우기");
  expect(await screen.findByText("적던 것을 지웠어요")).toBeTruthy();
  cleanup();
  await begin("flip-7", 3);
  expect(document.querySelector(".page-head")!.textContent).toContain("게임 시작, 1라운드");
  await press("뒤로");
  expect(await screen.findByRole("button", { name: "이어하기" })).toBeTruthy();
  cleanup();
  window.history.replaceState(null, "", "#/game/fairy-ring");
  render(<App />);
  await press("결과 기록");
  expect(await screen.findByText("누가 했어요?")).toBeTruthy();
  expect(button("결과 적기").disabled).toBe(true);
});
