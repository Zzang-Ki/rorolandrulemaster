import { expect, test } from "vitest";
import { canSwitch, lookForNew, type Moment } from "./switching";

const at = (hash: string, more: Partial<Moment> = {}): Moment => ({ hash, touched: true, hidden: false, busy: false, ...more });

test("새로고침하고 아직 안 눌렀으면 어느 화면이든 바로 바꾼다", () => {
  for (const hash of ["#/", "#/settings", "#/game/skull-king/play", "#/game/splendor/log"]) expect(canSwitch(at(hash, { touched: false }))).toBe(true);
});

test("쓰는 중에는 갑자기 바꾸지 않고, 로비로 돌아올 때 바꾼다", () => {
  expect(canSwitch(at("#/"))).toBe(false);
  expect(canSwitch(at("#/"), true)).toBe(true);
  expect(canSwitch(at("#/", { busy: true }), true)).toBe(false);
  expect(canSwitch(at("#/game/skull-king/play"), true)).toBe(false);
  expect(canSwitch(at("#/game/skull-king"), true)).toBe(false);
});

test("화면을 덮어도 점수를 적거나 세팅을 보던 중이면 그대로 둔다", () => {
  for (const hash of ["#/game/skull-king/play", "#/game/skull-king/play/faq", "#/game/splendor/log", "#/game/skull-king/setup", "#/settings"])
    expect(canSwitch(at(hash, { hidden: true }))).toBe(false);
  for (const hash of ["#/", "#/game/skull-king", "#/game/skull-king/records", "#/game/skull-king/faq"]) expect(canSwitch(at(hash, { hidden: true }))).toBe(true);
  expect(canSwitch(at("#/", { hidden: true, busy: true }))).toBe(false);
});

// ───────── 새 버전 확인 ─────────

const worker = (state: string) => Object.assign(new EventTarget(), { state }) as unknown as ServiceWorker;
const asked = (over: object) => ({ update: async () => undefined, installing: null, waiting: null, ...over }) as unknown as Parameters<typeof lookForNew>[0];

test("새 버전을 물어보면 있는지, 최신인지, 못 물어봤는지 알려 준다", async () => {
  expect(await lookForNew(undefined)).toBe("failed");
  expect(await lookForNew(asked({ update: async () => Promise.reject(new Error("오프라인")) }))).toBe("failed");
  expect(await lookForNew(asked({}))).toBe("latest");
  expect(await lookForNew(asked({ waiting: worker("installed") }))).toBe("new");
});

test("새 버전을 다 받을 때까지 기다린다", async () => {
  for (const [end, found] of [["installed", "new"], ["redundant", "failed"]]) {
    const coming = worker("installing");
    const answer = lookForNew(asked({ installing: coming }));
    setTimeout(() => {
      (coming as { state: string }).state = end;
      coming.dispatchEvent(new Event("statechange"));
    });
    expect(await answer).toBe(found);
  }
});
