import { expect, it } from "vitest";
import { builtInGames, hasScreen, loadGame } from "../index";
import { calc, show, type } from "./calc";
import type { SheetGame } from "./define";
import { fieldsOf, mainOf, viewOf } from "./score";
import type { State } from "./define";

const typed = (keys: string) => [...keys].reduce((text, key) => type(text, key), "");

it("숫자판: 이어서 더하고 곱하고 뺀다", () => {
  expect(calc(typed("3+5+12"))).toBe(20);
  expect(calc(typed("5*2+3*1"))).toBe(13);
  expect(calc(typed("12-15"))).toBe(-3);
  expect(calc(typed("-4"))).toBe(-4);
  expect(show("5*2-3")).toBe("5×2−3");
});

it("숫자판: 말이 안 되는 차례로 눌러도 엉키지 않는다", () => {
  expect(typed("+5")).toBe("5");
  expect(typed("007")).toBe("7");
  expect(typed("5++3")).toBe("5+3");
  expect(typed("5+-3")).toBe("5-3");
  expect(typed("5**2*3")).toBe("5*23");
  expect(typed("*4")).toBe("4");
  expect(typed("1234567")).toBe("123456");
  expect(calc("5+")).toBe(5);
  expect(calc("5*")).toBe(5);
  expect(calc("-")).toBe(0);
});

it("규칙서가 있는 게임은 모두 전용 점수판이 있다", () => {
  const waiting = builtInGames.filter((one) => (one.rulebook || ["bandits-payday", "crazy-time"].includes(one.id)) && !hasScreen(one.id));
  expect(waiting.map((one) => one.name)).toEqual([]);
});

it("모든 게임이 가장 적은 인원과 가장 많은 인원으로 시작되고, 칸 이름이 겹치지 않는다", async () => {
  for (const info of builtInGames.filter((one) => hasScreen(one.id) && one.id !== "skull-king")) {
    const module = (await loadGame(info.id)) as unknown as { sheet: SheetGame; start: (context: object) => State; summarize: (state: State, context: object) => { standings: unknown[] }; outcome?: (state: State, context: object) => unknown };
    for (const count of [info.players!.min, info.players!.max ?? 12]) {
      const context = { players: Array.from({ length: count }, (_, i) => ({ id: `p${i}`, name: `사람${i}` })), options: (module.sheet.options ?? []).map((one) => one.id) };
      const state = module.start(context);
      expect(module.summarize(state, context).standings, info.name).toHaveLength(module.outcome ? 0 : count);
      expect(module.outcome?.(state, context) ?? null, info.name).toBeNull();
      const view = viewOf(module.sheet, state, context);
      for (const section of [mainOf(module.sheet), ...(module.sheet.rounds ? [module.sheet.rounds] : [])]) {
        const ids = section.fields.map((field) => field.id);
        expect(new Set(ids).size, info.name).toBe(ids.length);
        fieldsOf(section, view);
        section.check?.(view.rounds[0] ?? view);
      }
    }
  }
});
