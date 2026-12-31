import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";

const GOAL = 30;

export default sheetGame({
  rulebook: "한국어 룰북",
  setup,
  faq,
  units: { teams: ["첫째 팀", "둘째 팀"] },
  fields: [{ id: "coins", label: "가진 동전", kind: "number", unit: "코인", page: 14, hint: "종료 단계에 팀이 가진 동전을 세요." }],
  check: (view) => (view.units.some((unit) => !unit.players.length || unit.players.length > 2) ? { text: "한 팀은 한 명이나 두 명이에요", stop: true } : null),
  waiting: `${GOAL}코인이 넘는 팀이 있어야 끝나요. 둘 다 넘고 같으면 더 해요`,
  outcome: (view) => {
    if (view.units.some((unit) => !unit.players.length || unit.players.length > 2)) return null;
    const [a, b] = view.units.map((unit) => view.of(unit.id).n("coins"));
    if (Math.max(a, b) < GOAL || a === b) return null;
    const team = view.units[a > b ? 0 : 1];
    return { log: { type: "winner", picked: team.players }, say: `${team.name}의 승리예요`, details: [{ label: "동전", text: `${Math.max(a, b)} 대 ${Math.min(a, b)}` }] };
  },
});
