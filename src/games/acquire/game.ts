import { sheetGame, type Look, type View } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";

/** 값이 어느 줄에서 시작하는지. 같은 크기라도 비싼 체인일수록 한 줄씩 위다. */
const CHAINS = [
  { id: "sackson", name: "색슨", tier: 0 }, { id: "tower", name: "타워", tier: 0 },
  { id: "american", name: "아메리칸", tier: 1 }, { id: "festival", name: "페스티벌", tier: 1 }, { id: "worldwide", name: "월드와이드", tier: 1 },
  { id: "continental", name: "콘티넨털", tier: 2 }, { id: "imperial", name: "임페리얼", tier: 2 },
];
const SECOND = [1500, 2200, 3000, 3700, 4200, 5000, 5700, 6200, 7000, 7700, 8200];
const THIRD = [1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000, 5500, 6000];
const roundUp = (money: number) => Math.ceil(money / 100) * 100;

/** 주식 정보 카드에서 몇 번째 줄인지. 두 칸이 안 되면 null */
function line(size: number, tier: number): number | null {
  if (size < 2) return null;
  const step = size <= 5 ? size - 2 : size <= 10 ? 4 : size <= 20 ? 5 : size <= 30 ? 6 : size <= 40 ? 7 : 8;
  return step + tier;
}
export const price = (size: number, tier: number) => {
  const at = line(size, tier);
  return at === null ? 0 : 200 + at * 100;
};

/** 재벌가 모드의 주주 보너스. shares는 사람마다 가진 주식 수 */
export function bonuses(size: number, tier: number, shares: number[]): number[] {
  const at = line(size, tier);
  if (at === null) return shares.map(() => 0);
  const prize = [price(size, tier) * 10, SECOND[at], THIRD[at]];
  const holders = shares.filter((n) => n > 0);
  if (holders.length === 1) return shares.map((n) => (n > 0 ? prize[0] + prize[2] : 0));
  const steps = [...new Set(holders)].sort((a, b) => b - a);
  const got = new Map<number, number>();
  let next = 0; // 아직 나누지 않은 첫 번째 보너스
  for (const step of steps) {
    if (next > 2) break;
    const people = holders.filter((n) => n === step).length;
    const mine = prize.slice(next, next + people);
    got.set(step, people === 1 ? mine[0] : roundUp(mine.reduce((sum, one) => sum + one, 0) / people));
    next += people;
  }
  return shares.map((n) => got.get(n) ?? 0);
}

const sizeOf = (view: View, chain: string) => view.shared.n(`${chain}:common`);
/** 클래식 모드의 보너스 표는 룰북에 실려 있지 않아서 받은 보너스를 그대로 적는다 */
const byHand = (view: View) => view.has("classic") || view.count === 2;

function worth(chain: (typeof CHAINS)[number], me: Look, view: View, id: string): number {
  const size = sizeOf(view, chain.id);
  const sale = me.n(chain.id) * price(size, chain.tier);
  if (byHand(view)) return sale;
  const all = bonuses(size, chain.tier, view.units.map((unit) => view.of(unit.id).n(chain.id)));
  return sale + all[view.units.findIndex((unit) => unit.id === id)];
}

export default sheetGame({
  rulebook: "한국어 룰북(2023년판)",
  setup,
  faq,
  options: [{ id: "classic", name: "클래식 모드 (보너스는 2대 주주까지)", kind: "variant" }],
  common: { label: "칸 수", max: 99, page: 10, hint: "게임판에 있는 이 체인의 타일 수예요. 없으면 비워 둬요." },
  fields: [
    { id: "cash", label: "현금", kind: "count", max: 999999, page: 12, hint: "주식을 팔기 전에 가진 돈이에요." },
    ...CHAINS.map((chain) => ({
      id: chain.id, label: chain.name, kind: "number" as const, unit: "주", page: 12, hint: "가진 주식 수를 적으면 주주 보너스와 판 돈이 저절로 나와요.",
      points: (me: Look, view: View, id: string) => worth(chain, me, view, id),
    })),
    { id: "bonus", label: "주주 보너스", kind: "count", max: 999999, page: 12, hint: "마지막에 받은 주주 보너스를 모두 더해서 적어요.", when: byHand },
  ],
});
