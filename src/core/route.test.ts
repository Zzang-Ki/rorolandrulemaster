import { expect, it } from "vitest";
import { faqOverHash, gameHash, parseRoute } from "./route";

it("홈과 모르는 주소", () => {
  expect(parseRoute("")).toEqual({ page: "home" });
  expect(parseRoute("#/what")).toEqual({ page: "home" });
  expect(parseRoute("#/game/%E0%A4%A")).toEqual({ page: "home" });
});
it("게임 메뉴와 화면", () => {
  expect(parseRoute(gameHash("skull-king"))).toEqual({ page: "game", gameId: "skull-king", section: "menu", faqOver: false });
  expect(parseRoute(gameHash("새 게임/1", "setup"))).toMatchObject({ gameId: "새 게임/1", section: "setup" });
});
it("한 판 적기, 그리고 적은 판 고치기", () => {
  expect(parseRoute("#/game/x/log")).toEqual({ page: "game", gameId: "x", section: "log", faqOver: false });
  expect(parseRoute("#/game/x/log/r1")).toMatchObject({ section: "log", recordId: "r1" });
});
it("게임 중에 FAQ를 열어도 아래 화면은 play 그대로", () => {
  const faq = faqOverHash(gameHash("x", "play"));
  expect(faq).toBe("#/game/x/play/faq");
  expect(parseRoute(faq)).toEqual({ page: "game", gameId: "x", section: "play", faqOver: true });
  expect(parseRoute(gameHash("x", "faq"))).toMatchObject({ section: "faq", faqOver: false });
});
