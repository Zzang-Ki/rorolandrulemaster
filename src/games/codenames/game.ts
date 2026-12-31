import { sheetGame, type View } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";

const TEAMS: [string, string] = ["빨간 팀", "파란 팀"];
/** 둘이나 셋이면 다 같이 한 팀이 되어 가상의 상대와 겨룬다 */
const coop = (view: View) => view.count <= 3;
const versus = (view: View) => !coop(view);
/** 먼저 시작한 팀은 아홉, 다른 팀은 여덟 */
export const agents = (view: View, team: string) => (view.shared.pick("first") === team ? 9 : 8);

export default sheetGame({
  rulebook: "한국어 룰북(2015년 구판)",
  setup,
  faq,
  units: (count) => (count <= 3 ? "together" : { teams: TEAMS }),
  layout: "rows",
  fields: [
    { id: "first", label: "먼저 시작한 팀", kind: "choice", shared: true, page: 3, hint: "요원이 9명이에요. 다른 팀은 8명이에요.", when: versus, choices: TEAMS.map((label, i) => ({ id: `t${i}`, label })) },
    { id: "found", label: "찾은 요원", kind: "count", max: 9, when: versus },
    { id: "assassin", label: "암살자를 만남", kind: "toggle", only: true, when: versus },
    { id: "end", label: "결과", kind: "choice", shared: true, page: 8, when: coop, choices: [{ id: "won", label: "우리 요원을 다 찾았어요" }, { id: "lost", label: "암살자를 만났거나 상대가 먼저 다 찾았어요" }] },
    { id: "left", label: "남은 상대 요원", kind: "count", max: 8, shared: true, page: 8, hint: "이겼을 때 1명에 1점이에요.", when: (view) => coop(view) && view.shared.pick("end") === "won" },
  ],
  check: (view) => {
    const over = versus(view) && view.shared.pick("first") ? view.units.find((unit) => view.of(unit.id).n("found") > agents(view, unit.id)) : undefined;
    return over ? { text: `${over.name}의 요원은 ${agents(view, over.id)}명이에요`, stop: true } : null;
  },
  waiting: "요원을 모두 찾거나 암살자를 만나면 끝나요",
  outcome: (view) => {
    if (coop(view)) {
      const end = view.shared.pick("end");
      if (!end) return null;
      const won = end === "won";
      const points = `${view.shared.n("left")}점`;
      return { log: { type: "coop", won }, say: won ? `이겼어요. 점수는 ${points}이에요` : "이번에는 졌어요", ...(won && { details: [{ label: "점수", text: points }] }) };
    }
    const win = (at: number, why: string) => {
      const team = view.units[at];
      return { log: { type: "winner" as const, picked: team.players }, say: `${team.name}의 승리예요`, details: [{ label: "이긴 팀", text: team.name }, { label: "끝난 까닭", text: why }] };
    };
    const lost = view.units.findIndex((unit) => view.of(unit.id).on("assassin"));
    if (lost >= 0) return win(1 - lost, "상대가 암살자를 만났어요");
    if (!view.shared.pick("first")) return null;
    const done = view.units.findIndex((unit) => view.of(unit.id).n("found") === agents(view, unit.id));
    return done >= 0 ? win(done, "요원을 모두 찾았어요") : null;
  },
});
