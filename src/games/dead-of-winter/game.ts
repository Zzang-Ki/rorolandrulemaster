import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";

const ENDS = [{ id: "goal", label: "공동목표를 이뤘어요" }, { id: "morale", label: "사기가 0이 됐어요" }, { id: "rounds", label: "라운드가 다 끝났어요" }];

export default sheetGame({
  rulebook: "한국어 룰북(2014년판)",
  setup,
  faq,
  options: [{ id: "coop", name: "완전 협력 모드", kind: "variant" }],
  forced: (count) => (count === 2 ? ["coop"] : []),
  layout: "rows",
  fields: [
    { id: "end", label: "어떻게 끝났어요?", kind: "choice", shared: true, page: 14, choices: ENDS },
    { id: "secret", label: "비밀목표를 이룸", kind: "toggle", page: 14, when: (view) => !view.has("coop") },
  ],
  waiting: "게임이 끝나면 까닭부터 눌러 주세요",
  outcome: (view) => {
    const end = ENDS.find((one) => one.id === view.shared.pick("end"));
    if (!end) return null;
    const details = [{ label: "끝난 까닭", text: end.label }];
    if (view.has("coop")) {
      const won = end.id === "goal";
      return { log: { type: "coop", won }, say: won ? "다 같이 이겼어요" : "이번에는 졌어요", details };
    }
    const winners = view.units.filter((unit) => view.of(unit.id).on("secret"));
    return {
      log: { type: "winner", picked: winners.map((unit) => unit.id) }, details,
      say: winners.length ? `이긴 사람: ${winners.map((unit) => unit.name).join(", ")}` : "비밀목표를 이룬 사람이 없으면 모두 져요",
    };
  },
});
