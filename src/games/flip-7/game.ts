import { sheetGame, type Look, type View } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";

const PLUS = [2, 4, 6, 8, 10];
const GOAL = 200;

/** 숫자를 더하고, ×2가 있으면 두 배, 그다음 더하기 카드, 숫자 카드 일곱 장이면 15점 더 */
export function flipScore(me: Look): number {
  const cards = me.list("cards");
  if (cards.includes("bust")) return 0;
  const numbers = cards.filter((id) => /^n/.test(id)).map((id) => Number(id.slice(1)));
  const plus = cards.filter((id) => /^p/.test(id)).reduce((sum, id) => sum + Number(id.slice(1)), 0);
  return numbers.reduce((sum, n) => sum + n, 0) * (cards.includes("x2") ? 2 : 1) + plus + (numbers.length >= 7 ? 15 : 0);
}

const best = (view: View) => Math.max(...view.units.map((unit) => view.total(unit.id)));

export default sheetGame({
  rulebook: "영어 룰북(아스모디 캐나다판)",
  setup,
  faq,
  rounds: {
    fields: [{
      id: "cards", label: "받은 카드", kind: "picks", page: 9, hint: "앞에 놓인 카드를 눌러요. 같은 숫자가 또 나왔으면 버스트예요.",
      choices: [
        ...Array.from({ length: 13 }, (_, n) => ({ id: `n${n}`, label: `${n}` })),
        { id: "x2", label: "×2" }, ...PLUS.map((n) => ({ id: `p${n}`, label: `+${n}` })), { id: "bust", label: "버스트" },
      ],
      points: flipScore,
    }],
    check: (view) => {
      const over = view.units.find((unit) => view.of(unit.id).list("cards").filter((id) => /^n/.test(id)).length > 7);
      return over ? { text: `${over.name}: 숫자 카드는 일곱 장까지예요`, stop: true } : null;
    },
    over: (view) => (best(view) >= GOAL ? `${GOAL}점을 넘겼어요. 이 라운드로 끝나요` : null),
  },
});
