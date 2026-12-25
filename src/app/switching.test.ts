import { expect, test } from "vitest";
import { canSwitch, type Moment } from "./switching";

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
