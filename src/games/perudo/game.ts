import { sheetGame, type View } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";

const START = 5;
const alive = (view: View) => view.units.filter((unit) => view.of(unit.id).n("dice") > 0);

export default sheetGame({
  rulebook: "영어 룰북(2024년)",
  setup,
  faq,
  layout: "rows",
  fields: [{ id: "dice", label: "남은 주사위", kind: "count", max: START }],
  begin: ({ players }) => ({ shared: {}, cells: Object.fromEntries(players.map((one) => [one.id, { dice: START }])) }),
  // 주사위가 다 떨어진 차례를 적어 두어 나중에 등수를 매긴다
  after: (state) => {
    const { cells } = state.main;
    const last = Math.max(0, ...Object.values(cells).map((one) => (typeof one.out === "number" ? one.out : 0)));
    return {
      ...state,
      main: {
        ...state.main,
        cells: Object.fromEntries(Object.entries(cells).map(([id, { out, ...one }]) => [id, one.dice === 0 ? { ...one, out: out ?? last + 1 } : one])),
      },
    };
  },
  waiting: "주사위를 잃으면 빼고, 되찾으면 더해요",
  outcome: (view) => {
    const left = alive(view);
    if (left.length !== 1) return null;
    const out = view.units.filter((unit) => unit !== left[0]).sort((a, b) => view.of(b.id).n("out") - view.of(a.id).n("out"));
    return { log: { type: "rank", order: [left[0], ...out].map((unit) => unit.id) }, say: `${left[0].name}만 주사위가 남았어요` };
  },
});
