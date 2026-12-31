import { sheetGame, type View } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";

const TWO = 2;
const solo = (view: View) => view.count === 3;
const versus = (view: View) => !solo(view);

/** 같은 라운드에 둘 다 끝낼 조건이 됐거나 여덟 라운드를 다 했을 때 견주는 점수 */
const net = (view: View, at: number) => view.of(`t${at}`).n("decoded") - view.of(`t${at}`).n("missed");
const reached = (view: View, at: number) => view.of(`t${at}`).n("decoded") >= TWO || view.of(`t${1 - at}`).n("missed") >= TWO;
const compare = (view: View) => versus(view) && ((reached(view, 0) && reached(view, 1)) || (view.shared.on("ended") && !reached(view, 0) && !reached(view, 1)));
const guessing = (view: View) => compare(view) && net(view, 0) === net(view, 1);

export default sheetGame({
  rulebook: "한국어 룰북(2017년)",
  setup,
  faq,
  units: (count) => ({ teams: count === 3 ? ["둘이 한 팀", "혼자 하는 사람"] : ["흰색 팀", "검은색 팀"] }),
  layout: "rows",
  fields: [
    { id: "decoded", label: "해독 토큰", kind: "count", max: TWO, page: 6, when: versus },
    { id: "missed", label: "오답 토큰", kind: "count", max: TWO, page: 6, when: versus },
    { id: "ended", label: "여덟 라운드를 다 했어요?", kind: "toggle", shared: true, page: 7, hint: "두 개를 모은 팀이 없을 때만 눌러요.", when: versus },
    { id: "words", label: "맞힌 상대 단어", kind: "count", max: 4, page: 7, when: guessing },
    { id: "solo", label: "혼자 하는 사람의 해독 토큰", kind: "count", max: TWO, shared: true, page: 12, hint: "상대 코드를 맞히거나, 둘이 한 팀이 틀리면 받아요.", when: solo },
    { id: "five", label: "다섯 라운드를 다 했어요?", kind: "toggle", shared: true, page: 12, when: solo },
  ],
  check: (view) => (solo(view) && view.units[1].players.length !== 1 ? { text: "셋이면 한 명이 혼자, 두 명이 한 팀이에요", stop: true } : guessing(view) ? { text: "토큰 점수가 같아요. 상대 단어를 더 많이 맞힌 팀이 이겨요" } : null),
  waiting: "라운드가 끝날 때마다 받은 토큰을 더해요",
  outcome: (view) => {
    const win = (teams: number[], why: string) => {
      const units = teams.map((at) => view.units[at]);
      return {
        log: { type: "winner" as const, picked: units.flatMap((unit) => unit.players) }, details: [{ label: "끝난 까닭", text: why }],
        say: units.length > 1 ? "두 팀이 함께 이겼어요" : `${units[0].name}의 승리예요`,
      };
    };
    if (solo(view)) {
      if (view.units[1].players.length !== 1) return null;
      if (view.shared.n("solo") >= TWO) return win([1], "혼자 하는 사람이 해독 토큰 두 개를 모았어요");
      return view.shared.on("five") ? win([0], "다섯 라운드를 버텼어요") : null;
    }
    if (compare(view)) {
      const [a, b] = [net(view, 0), net(view, 1)];
      if (a !== b) return win([a > b ? 0 : 1], "토큰 점수로 가렸어요");
      if (!view.units.some((unit) => view.of(unit.id).filled("words"))) return null;
      const [x, y] = [view.of("t0").n("words"), view.of("t1").n("words")];
      return x === y ? win([0, 1], "단어까지 똑같이 맞혔어요") : win([x > y ? 0 : 1], "상대 단어를 더 많이 맞혔어요");
    }
    const at = [0, 1].findIndex((one) => reached(view, one));
    if (at < 0) return null;
    return win([at], view.of(`t${at}`).n("decoded") >= TWO ? "해독 토큰 두 개를 모았어요" : "상대가 오답 토큰 두 개를 받았어요");
  },
});
