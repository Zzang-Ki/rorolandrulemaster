import { sheetGame, type View } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";

const ROLES = [{ id: "sheriff", label: "보안관", only: true }, { id: "deputy", label: "부관" }, { id: "outlaw", label: "무법자" }, { id: "renegade", label: "배신자", only: true }];

/** 인원마다 역할이 몇 장씩인지 */
export const rolesFor = (count: number): Record<string, number> => ({
  sheriff: 1, renegade: 1, outlaw: count >= 6 ? 3 : 2, deputy: count >= 7 ? 2 : count >= 5 ? 1 : 0,
});

const who = (view: View, role: string) => view.units.filter((unit) => view.of(unit.id).pick("role") === role);

/** 역할 수가 룰북과 다르면 무엇이 다른지 */
function wrong(view: View): string | null {
  const need = rolesFor(view.count);
  const over = ROLES.find((role) => who(view, role.id).length > need[role.id]);
  if (over) return `${view.count}명이 하면 ${over.label} ${need[over.id]}명이에요`;
  return null;
}

export default sheetGame({
  rulebook: "영어 룰북(4판)",
  setup,
  faq,
  layout: "rows",
  fields: [
    { id: "dead", label: "탈락", kind: "toggle", page: 4 },
    { id: "role", label: "역할", kind: "choice", page: 1, choices: ROLES.map((role) => ({ ...role, when: (view: View) => rolesFor(view.count)[role.id] > 0 })) },
  ],
  check: (view) => {
    const text = wrong(view);
    return text ? { text, stop: true } : null;
  },
  waiting: "탈락하면 누르고, 역할이 드러나면 골라 주세요",
  outcome: (view) => {
    if (wrong(view) || ROLES.some((role) => who(view, role.id).length !== rolesFor(view.count)[role.id])) return null;
    const dead = (id: string) => view.of(id).on("dead");
    const standing = view.units.filter((unit) => !dead(unit.id));
    const [sheriff, deputy, outlaw, renegade] = ROLES.map((role) => who(view, role.id));
    const roles = { label: "역할", text: ROLES.filter((role) => who(view, role.id).length).map((role) => `${role.label} ${who(view, role.id).map((unit) => unit.name).join(", ")}`).join(" / ") };
    const won = (units: typeof standing, say: string, why: string) => ({ log: { type: "winner" as const, picked: units.map((unit) => unit.id) }, say, details: [{ label: "끝난 까닭", text: why }, roles] });
    if (dead(sheriff[0].id)) {
      if (standing.length === 1 && standing[0] === renegade[0]) return won(renegade, "배신자의 승리예요", "배신자 혼자 살아남았어요");
      return won(outlaw, "무법자의 승리예요", "보안관이 쓰러졌어요");
    }
    if ([...outlaw, ...renegade].every((unit) => dead(unit.id))) return won([...sheriff, ...deputy], deputy.length ? "보안관과 부관의 승리예요" : "보안관의 승리예요", "무법자와 배신자가 모두 쓰러졌어요");
    return null;
  },
});
