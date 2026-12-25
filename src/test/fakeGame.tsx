import type { GameModule } from "../games/types";

/** 테스트에서만 쓰는 가짜 게임: 한 명씩 +1점. 앱에는 들어가지 않는다. */
export const fakeGame: GameModule<Record<string, number>> = {
  version: 1,
  rulebook: "가짜 룰북",
  options: [{ id: "ex", name: "확장 카드", kind: "expansion" }],
  setup: (count, options) => [
    { id: "deal", area: "personal", text: "한 명씩 카드를 나눠 가져요", counts: [{ label: "카드", count: 12 - count }], page: 2 },
    { id: "board", area: "shared", text: "가운데에 판을 펼쳐요", page: 2 },
    ...(options.includes("ex") ? [{ id: "ex", area: "shared" as const, text: "확장 카드를 섞어요", page: 9 }] : []),
    { id: "first", area: "first", text: "가장 어린 사람부터 해요", page: 3 },
  ],
  faq: [
    { id: "q1", group: "점수", question: "동점이면 어떻게 해요?", answer: "함께 이겨요.", page: 7 },
    { id: "q2", group: "진행", watchOut: true, question: "카드를 두 장 낼 수 있어요?", answer: "아니요, 한 장만 내요.", page: 5 },
  ],
  start: ({ players }) => Object.fromEntries(players.map((p) => [p.id, 0])),
  summarize: (state, { players }) => ({
    standings: players
      .map((p) => ({ playerId: p.id, total: state[p.id], rank: 1 + players.filter((o) => state[o.id] > state[p.id]).length }))
      .sort((a, b) => a.rank - b.rank),
    breakdown: [{ label: "점수", values: state }],
  }),
  Screen: ({ state, context, onChange, onFinish }) => (
    <div>
      {context.players.map((p) => (
        <button key={p.id} onClick={() => onChange({ ...state, [p.id]: state[p.id] + 1 })}>{`${p.name} ${state[p.id]}`}</button>
      ))}
      <button onClick={onFinish}>끝내기</button>
    </div>
  ),
};
