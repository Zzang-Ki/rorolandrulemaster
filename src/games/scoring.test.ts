import { expect, it } from "vitest";
import { builtInGames, hasScreen } from ".";
import type { SheetGame } from "./kit";
import type { GameModule } from "./types";

const modules = import.meta.glob<{ default: GameModule & { sheet?: SheetGame } }>("./*/game.ts", { eager: true });
const names = (list: typeof builtInGames) => list.map((game) => game.name);

it("모든 게임이 점수를 언제 적는지 정해 두었다", () => {
  expect(names(builtInGames.filter((game) => !["live", "tally", "result"].includes(game.scoring)))).toEqual([]);
});

it("점수판이 없는 게임은 결과 기록이다", () => {
  expect(names(builtInGames.filter((game) => !hasScreen(game.id) && game.scoring !== "result"))).toEqual([]);
});

it("라운드마다 적는 게임은 게임 시작이다", () => {
  const rounds = builtInGames.filter((game) => modules[`./${game.id}/game.ts`]?.default.sheet?.rounds);
  expect(rounds.length).toBeGreaterThan(0);
  expect(names(rounds.filter((game) => game.scoring !== "live"))).toEqual([]);
});
