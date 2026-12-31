import { describe, expect, it } from "vitest";
import type { GameModule } from "./types";

const files = import.meta.glob<{ default: GameModule }>("./*/game.ts", { eager: true });
const games = Object.entries(files).map(([path, file]) => ({ id: path.split("/")[1], module: file.default }));

describe("게임별 FAQ", () => {
  it("점수판이 있는 게임에는 모두 FAQ가 있다", () => {
    expect(games.filter(({ module }) => !module.faq?.length).map(({ id }) => id)).toEqual([]);
    expect(games).toHaveLength(45);
  });

  it.each(games)("$id: 이름이 겹치지 않고, 쪽수나 출처가 있고, 에러플 주의가 3~5개다", ({ module }) => {
    const faq = module.faq ?? [];
    expect(new Set(faq.map((item) => item.id)).size).toBe(faq.length);
    expect(new Set(faq.map((item) => item.question)).size).toBe(faq.length);
    expect(faq.filter((item) => !item.page && !item.source).map((item) => item.id)).toEqual([]);
    const watchOut = faq.filter((item) => item.watchOut).length;
    expect(watchOut).toBeGreaterThanOrEqual(3);
    expect(watchOut).toBeLessThanOrEqual(5);
  });

  it.each(games)("$id: 답은 한눈에 읽히게 짧고 빈칸이 없다", ({ module }) => {
    for (const item of module.faq ?? []) {
      expect(item.question.trim(), item.id).not.toBe("");
      expect(item.answer.trim(), item.id).not.toBe("");
      expect(item.question.length, item.id).toBeLessThanOrEqual(45);
      expect(item.answer.length, item.id).toBeLessThanOrEqual(90);
    }
  });
});
