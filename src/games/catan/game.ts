import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


const GOAL = 10;

export default sheetGame({
  rulebook: "한국어 룰북",
  setup,
  faq,
  layout: "rows",
  fields: [
    { id: "settlements", label: "마을", kind: "count", max: 5 },
    { id: "cities", label: "도시", kind: "count", max: 4, points: 2 },
    { id: "cards", label: "승점 카드", kind: "count", max: 5 },
    { id: "road", label: "최장 교역로", kind: "toggle", points: 2, only: true },
    { id: "army", label: "최강 기사단", kind: "toggle", points: 2, only: true },
  ],
  begin: ({ players }) => ({ shared: {}, cells: Object.fromEntries(players.map((one) => [one.id, { settlements: 2 }])) }),
  check: (view) => {
    const there = view.units.filter((unit) => view.total(unit.id) >= GOAL);
    return { text: there.length ? `${there.map((unit) => unit.name).join(", ")} ${GOAL}점이 됐어요. 자기 차례면 이겨요` : `자기 차례에 ${GOAL}점이 되면 이겨요` };
  },
  tie: [{ text: "자기 차례에 먼저 10점이 된 사람" }],
});
