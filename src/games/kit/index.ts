import type { GameModule } from "../types";
import type { SheetGame, State } from "./define";
import { makeScreen } from "./Screen";
import { roundName, start, summarize, viewOf } from "./score";

export type { Choice, Field, Look, Outcome, SheetGame, View } from "./define";

/** 게임 하나의 칸 목록과 계산(SheetGame)으로 점수판을 만든다 */
export const sheetGame = (game: SheetGame): GameModule<State> & { sheet: SheetGame } => ({
  sheet: game,
  version: game.version ?? 1,
  rulebook: game.rulebook,
  options: game.options,
  setup: game.setup,
  setupOptions: game.setupOptions,
  setupRulebook: game.setupRulebook,
  faq: game.faq,
  start: (context) => start(game, context),
  summarize: (state, context) => summarize(game, state, context),
  ...(game.outcome && {
    outcome: (state: State, context) => {
      const found = game.outcome!(viewOf(game, state, context));
      return found && { log: found.log, ...(found.details?.length && { details: found.details }) };
    },
  }),
  ...(game.rounds && { status: (state: State) => `${state.rounds.length}${roundName(game)}` }),
  Screen: makeScreen(game),
});
