import type { GameModule } from "../types";
import { faq } from "./faq";
import { OPTIONS, RULEBOOK } from "./rules";
import { Screen } from "./Screen";
import { start, status, summarize, type State } from "./score";
import { setup } from "./setup";

export default {
  version: 1,
  rulebook: RULEBOOK,
  options: OPTIONS,
  setup,
  faq,
  start,
  summarize,
  status,
  Screen,
} satisfies GameModule<State>;
