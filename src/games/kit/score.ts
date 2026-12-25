import type { PlayContext, Summary } from "../types";
import { calc, termsOf } from "./calc";
import type { Field, Look, Part, Section, SheetGame, State, Unit, Value, Values, View } from "./define";

export const TOGETHER = "all";

export const emptyPart = (): Part => ({ shared: {}, cells: {} });

export function start(game: SheetGame, context: PlayContext): State {
  const { players } = context;
  return {
    main: game.begin?.(context) ?? emptyPart(),
    rounds: game.rounds ? [emptyPart()] : [],
    ...(typeof unitsKind(game, players.length) === "object" && { teams: Object.fromEntries(players.map((player, i) => [player.id, i % 2])) }),
  };
}

const unitsKind = (game: SheetGame, count: number) => (typeof game.units === "function" ? game.units(count) : game.units);

export function unitsOf(game: SheetGame, state: State, { players }: PlayContext): Unit[] {
  const kind = unitsKind(game, players.length);
  if (kind === "together") return [{ id: TOGETHER, name: "다 같이", players: players.map((one) => one.id) }];
  if (game.pairsFrom && players.length >= game.pairsFrom) {
    return Array.from({ length: Math.ceil(players.length / 2) }, (_, i) => {
      const two = players.slice(i * 2, i * 2 + 2);
      return { id: two[0].id, name: two.map((one) => one.name).join(", "), players: two.map((one) => one.id) };
    });
  }
  if (kind) {
    return kind.teams.map((name, i) => ({ id: `t${i}`, name, players: players.filter((one) => (state.teams?.[one.id] ?? 0) === i).map((one) => one.id) }));
  }
  return players.map((one) => ({ id: one.id, name: one.name, players: [one.id] }));
}

export function isFilled(value: Value | undefined): boolean {
  if (value === undefined || value === "" || value === false) return false;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") return Object.values(value).some((one) => one > 0);
  return true;
}

export const isEmpty = (part: Part) => ![part.shared, ...Object.values(part.cells)].some((values) => Object.values(values).some(isFilled));

export function numberOf(value: Value | undefined): number {
  if (value === undefined) return 0;
  if (typeof value === "string") return calc(value);
  if (typeof value === "number") return value;
  if (typeof value === "boolean") return value ? 1 : 0;
  if (Array.isArray(value)) return value.length;
  return Object.values(value).reduce((sum, one) => sum + one, 0);
}

function look(values: Values = {}): Look {
  return {
    n: (id) => numberOf(values[id]),
    on: (id) => values[id] === true,
    pick: (id) => (typeof values[id] === "string" ? (values[id] as string) : ""),
    list: (id) => (Array.isArray(values[id]) ? (values[id] as string[]) : []),
    part: (id, key) => (typeof values[id] === "object" && !Array.isArray(values[id]) ? ((values[id] as Record<string, number>)[key] ?? 0) : 0),
    pairs: (id) => (typeof values[id] === "string" ? termsOf(values[id] as string).map((term) => term.pair) : []),
    filled: (id) => isFilled(values[id]),
  };
}

export function viewOf(game: SheetGame, state: State, context: PlayContext): View {
  const units = unitsOf(game, state, context);
  const options = optionsOf(game, context);
  const names = new Map([...context.players, ...units].map((one) => [one.id, one.name]));
  const totals = new Map<string, number>();
  const base = {
    count: context.players.length,
    has: (option: string) => options.includes(option),
    units,
    name: (id: string) => names.get(id) ?? "",
    total: (id: string) => {
      if (!totals.has(id)) {
        totals.set(id, 0); // 계산하는 동안 자기 총점을 다시 부르면 0으로 본다
        const rounds = game.rounds ? view.rounds.reduce((sum, round) => sum + sectionTotal(game.rounds!, round, id), 0) : 0;
        totals.set(id, rounds + sectionTotal(mainOf(game), view.main, id));
      }
      return totals.get(id)!;
    },
  };
  const wrap = (part: Part): View => ({
    ...base,
    shared: look(part.shared),
    of: (id) => look(part.cells[id]),
    get rounds() { return view.rounds; },
    get main() { return view.main; },
  });
  const view = {} as { rounds: View[]; main: View };
  view.main = wrap(state.main);
  view.rounds = state.rounds.map(wrap);
  return view.main;
}

export const optionsOf = (game: SheetGame, { players, options }: PlayContext) => [...new Set([...options, ...(game.forced?.(players.length) ?? [])])];

export const mainOf = (game: SheetGame): Section => ({ fields: game.fields ?? [], layout: game.layout, short: game.short, common: game.common, check: game.check });

export const fieldsOf = (section: Section, view: View): Field[] => section.fields.filter((field) => !field.when || field.when(view));

/** 이 칸이 주는 점수. null이면 점수와 상관없는 칸 */
export function pointsOf(field: Field, view: View, id: string): number | null {
  if (field.shared || field.points === null) return null;
  const me = view.of(id);
  if (typeof field.points === "function") return field.points(me, view, id);
  switch (field.kind) {
    case "number":
    case "count":
    case "parts":
      return me.n(field.id) * (field.points ?? 1);
    case "toggle":
      return me.on(field.id) ? (field.points ?? 0) : 0;
    case "choice":
      return field.choices?.find((one) => one.id === me.pick(field.id))?.points ?? 0;
    default:
      return null;
  }
}

export const sectionTotal = (section: Section, view: View, id: string): number =>
  fieldsOf(section, view).reduce((sum, field) => sum + (pointsOf(field, view, id) ?? 0), 0);

export interface Ranked {
  unit: Unit;
  total: number;
  rank: number;
}
export interface Ranking {
  list: Ranked[];
  /** 1등이 같아서 물어봐야 할 때 */
  ask: { among: string; units: Unit[]; text: string } | null;
  note?: string;
}

/** 총점으로 줄 세우고, 같으면 룰북의 동점 규칙을 차례로 쓴다. 적은 값으로 알 수 없는 것만 1등 동점일 때 물어본다. */
export function ranking(game: SheetGame, state: State, view: View): Ranking {
  const steps = game.tie ?? [];
  const firstAsk = steps.findIndex((step) => !step.by);
  const auto = firstAsk < 0 ? steps : steps.slice(0, firstAsk);
  const rows = view.units.map((unit) => ({ unit, keys: [view.total(unit.id), ...auto.map((step) => step.by!(view.of(unit.id), view, unit.id))] }));
  const compare = (a: number[], b: number[]) => {
    const at = a.findIndex((value, i) => value !== b[i]);
    return at < 0 ? 0 : b[at] - a[at];
  };
  const list = rows
    .map((row) => ({ unit: row.unit, total: row.keys[0], rank: 1 + rows.filter((other) => compare(other.keys, row.keys) < 0).length }))
    .sort((a, b) => a.rank - b.rank);
  const best = list.filter((one) => one.total === list[0]?.total);
  const top = list.filter((one) => one.rank === 1);
  if (best.length < 2 || !best.some((one) => one.total !== 0)) return { list, ask: null };
  if (top.length === 1) {
    const mine = rows.find((row) => row.unit === top[0].unit)!.keys;
    const rival = rows.filter((row) => row.unit !== top[0].unit && row.keys[0] === mine[0]).sort((a, b) => compare(a.keys, b.keys))[0];
    const at = mine.findIndex((value, i) => value !== rival.keys[i]);
    return { list, ask: null, note: `동점이라 ${auto[at - 1].text}이 이겼어요` };
  }
  const shared = "동점이라 함께 이겼어요";
  if (firstAsk < 0) return { list, ask: null, note: shared };
  const among = top.map((one) => one.unit.id).sort().join(" ");
  const text = steps.slice(firstAsk).map((step) => step.text).join(", 같으면 ");
  const ask = { among, units: top.map((one) => one.unit), text };
  if (state.tie?.among !== among) return { list, ask };
  if (state.tie.pick === null) return { list, ask, note: shared };
  const picked = state.tie.pick;
  return {
    list: list.map((one) => (one.rank === 1 && one.unit.id !== picked ? { ...one, rank: 2 } : one)).sort((a, b) => a.rank - b.rank),
    ask,
    note: `동점이라 ${steps[firstAsk].text}이 이겼어요`,
  };
}

export function summarize(game: SheetGame, state: State, context: PlayContext): Summary {
  if (game.outcome) return { standings: [], breakdown: [] };
  const view = viewOf(game, state, context);
  const { list, note } = ranking(game, state, view);
  const spread = (points: (id: string) => number) => Object.fromEntries(view.units.flatMap((unit) => unit.players.map((id) => [id, points(unit.id)])));
  const main = mainOf(game);
  // 적지 않고 끝낸 마지막 라운드는 점수표에 남기지 않는다
  const played = state.rounds.length > 1 && isEmpty(state.rounds.at(-1)!) ? view.rounds.slice(0, -1) : view.rounds;
  return {
    standings: list.flatMap((one) => one.unit.players.map((playerId) => ({ playerId, rank: one.rank, total: one.total }))),
    breakdown: [
      ...played.map((round, i) => ({ label: `${i + 1}${roundName(game)}`, values: spread((id) => sectionTotal(game.rounds!, round, id)) })),
      ...fieldsOf(main, view)
        .filter((field) => view.units.some((unit) => pointsOf(field, view, unit.id)))
        .map((field) => ({ label: field.label, values: spread((id) => pointsOf(field, view, id) ?? 0) })),
    ],
    ...(note && { tieNote: note }),
  };
}

export const roundName = (game: SheetGame) => game.rounds?.name ?? "라운드";

/** 어디에 적는지: 몇 번째 라운드(null이면 마지막 장), 누구 칸(null이면 공용) */
export interface Spot {
  round: number | null;
  unit: string | null;
}

export function put(state: State, spot: Spot, field: Field, value: Value | undefined): State {
  const edit = (part: Part): Part => {
    const set = (values: Values = {}): Values => {
      const { [field.id]: _, ...rest } = values;
      return value === undefined || value === false || value === "" ? rest : { ...rest, [field.id]: value };
    };
    if (spot.unit === null) return { ...part, shared: set(part.shared) };
    let cells = { ...part.cells, [spot.unit]: set(part.cells[spot.unit]) };
    // 한 사람만 가질 수 있는 것은 다른 사람에게서 뺀다
    const single = (field.only && value === true) || (typeof value === "string" && field.choices?.find((one) => one.id === value)?.only);
    if (single) {
      cells = Object.fromEntries(Object.entries(cells).map(([id, values]) => {
        if (id === spot.unit || values[field.id] !== value) return [id, values];
        const { [field.id]: _, ...rest } = values;
        return [id, rest];
      }));
    }
    return { ...part, cells };
  };
  if (spot.round === null) return { ...state, main: edit(state.main) };
  return { ...state, rounds: state.rounds.map((part, i) => (i === spot.round ? edit(part) : part)) };
}

export const partOf = (state: State, round: number | null): Part => (round === null ? state.main : state.rounds[round]);
export const valueOf = (state: State, spot: Spot, field: Field): Value | undefined => {
  const part = partOf(state, spot.round);
  return (spot.unit === null ? part.shared : part.cells[spot.unit])?.[field.id];
};
export const maxOf = (field: Field, view: View): number => (typeof field.max === "function" ? field.max(view) : (field.max ?? 99));
