import { useState } from "react";
import { ko } from "../../ko";
import { Chip } from "../../ui/bits";
import { Icon } from "../../ui/Icon";
import type { GameScreenProps } from "../types";
import type { Field, SheetGame, State, Value } from "./define";
import { Rows } from "./Rows";
import { emptyPart, isEmpty, mainOf, put, ranking, roundName, viewOf, type Ranking, type Spot } from "./score";
import { Table } from "./Table";
import "./kit.css";

const t = ko.sheet;

/** 게임별 점수판. 무엇을 적는지는 game이 정하고, 여기서는 라운드를 넘기고 끝내는 일을 맡는다. */
export function makeScreen(game: SheetGame) {
  return function SheetScreen({ state, context, onChange, onFinish }: GameScreenProps<State>) {
    const live = state.rounds.length - 1;
    const name = roundName(game);
    /** 라운드 번호. 라운드가 없는 게임이거나 마지막 장이면 null */
    const [open, setOpen] = useState<number | "main" | null>(null);
    const main = mainOf(game);
    const hasMain = main.fields.length > 0;
    const now: number | null = !game.rounds || (open === "main" && hasMain) ? null : typeof open === "number" && open < live ? open : live;

    const view = viewOf(game, state, context);
    const section = now === null ? main : game.rounds!;
    const part = now === null ? view.main : view.rounds[now];
    const ranks = ranking(game, state, view);
    const scored = !game.outcome;

    const change = (next: State, typing?: boolean) => onChange(game.after ? game.after(next, context) : next, typing);
    const set = (unit: string | null, field: Field, value: Value | undefined, typing?: boolean) => change(put(state, { round: now, unit } satisfies Spot, field, value), typing);

    const props = { game, section, view: part, state, round: now, ranks, scored, set };
    return (
      <div className="kit">
        {state.teams && <Teams state={state} units={view.units} players={context.players} onChange={change} />}
        {game.rounds && (
          <nav className="kit-rounds" aria-label={name}>
            {Array.from({ length: game.rounds.count ?? state.rounds.length }, (_, i) => (
              <button
                key={i} className={`kit-round${i === now ? " now" : i < live ? " done" : ""}`} disabled={i > live}
                aria-label={t.round(i + 1, name)} aria-current={i === now ? "step" : undefined} onClick={() => setOpen(i)}
              >
                {i + 1}
              </button>
            ))}
            {hasMain && <button className={`kit-round wide${now === null ? " now" : ""}`} aria-current={now === null ? "step" : undefined} onClick={() => setOpen("main")}>{game.mainName ?? t.lastSheet}</button>}
            {now !== null && now < live && <p>{t.fixing(now + 1, name)}</p>}
          </nav>
        )}
        {section.layout === "rows" ? <Rows key={String(now)} {...props} /> : <Table key={String(now)} {...props} />}
        <Foot
          game={game} state={state} view={view} now={now} live={live} ranks={ranks} hasMain={hasMain}
          filled={[state.main, ...state.rounds].some((one) => !isEmpty(one))}
          onTie={(pick) => change({ ...state, tie: { among: ranks.ask!.among, pick } })}
          onNext={() => { setOpen(null); change({ ...state, rounds: [...state.rounds, emptyPart()] }); }}
          onOpen={setOpen} onFinish={onFinish}
        />
      </div>
    );
  };
}

function Teams({ state, units, players, onChange }: { state: State; units: { id: string; name: string; players: string[] }[]; players: { id: string; name: string }[]; onChange: (next: State) => void }) {
  return (
    <section className="kit-teams" aria-label={t.teams}>
      {units.map((unit, i) => (
        <div key={unit.id}>
          <b>{unit.name}</b>
          {players.filter((one) => unit.players.includes(one.id)).map((one) => (
            <button key={one.id} className="chip" onClick={() => onChange({ ...state, teams: { ...state.teams, [one.id]: (i + 1) % units.length } })}>{one.name}</button>
          ))}
          {!unit.players.length && <span className="hint">{t.none}</span>}
        </div>
      ))}
      <p className="hint">{t.teamsHint}</p>
    </section>
  );
}

function Foot(props: {
  game: SheetGame; state: State; view: ReturnType<typeof viewOf>; now: number | null; live: number; ranks: Ranking; hasMain: boolean; filled: boolean;
  onTie: (pick: string | null) => void; onNext: () => void; onOpen: (open: "main" | null) => void; onFinish: () => void;
}) {
  const { game, state, view, now, live, ranks, hasMain, filled } = props;
  const name = roundName(game);
  const part = now === null ? view.main : view.rounds[now];
  const notice = (now === null ? mainOf(game) : game.rounds!).check?.(part) ?? null;
  const stop = !!notice?.stop;
  const wrong = notice?.stop === true;
  const outcome = game.outcome?.(view) ?? null;
  const over = now !== null ? (game.rounds!.over?.(view) ?? null) : null;
  const last = now !== null && now === live && (over !== null || live + 1 === game.rounds!.count);
  /** 이제 누가 이겼는지만 남은 자리 */
  const closing = game.outcome ? outcome !== null : now === null || (last && !hasMain);
  const ask = !game.outcome && !stop && filled && closing ? ranks.ask : null;

  if (now !== null && now < live) {
    return (
      <footer className="kit-foot">
        <p className={wrong ? "warn" : ""} role="status">{notice?.text}</p>
        <button className="button primary" disabled={stop} onClick={() => props.onOpen(null)}>{t.back(live + 1, name)}</button>
      </footer>
    );
  }
  const text = outcome?.say ?? (stop || notice ? notice!.text : (over ?? (game.outcome ? game.waiting : now === null ? (ranks.note ?? t.empty) : "")));
  return (
    <footer className="kit-foot">
      {ask ? (
        <div className="kit-tie">
          <span>{t.tie(ask.text)}</span>
          {ask.units.map((unit) => <Chip key={unit.id} on={state.tie?.among === ask.among && state.tie.pick === unit.id} onClick={() => props.onTie(unit.id)}>{unit.name}</Chip>)}
          <Chip on={state.tie?.among === ask.among && state.tie.pick === null} onClick={() => props.onTie(null)}>{t.same}</Chip>
        </div>
      ) : (
        <p className={wrong && !outcome ? "warn" : ""} role="status">{(outcome || over) && <Icon name="check" size={30} />}{text}</p>
      )}
      {!game.outcome && now !== null && live > 0 && !last && !hasMain && <button className="button quiet" disabled={stop && !isEmpty(state.rounds[live])} onClick={props.onFinish}>{t.stop}</button>}
      {now !== null && !last && !game.outcome && <button className="button primary" disabled={stop} onClick={props.onNext}>{t.nextRound(live + 2, name)}</button>}
      {last && hasMain && <button className="button primary" disabled={stop} onClick={() => props.onOpen("main")}>{game.mainName ?? t.lastSheet}</button>}
      {(closing || (game.outcome && now === null)) && (
        <button className="button primary" disabled={(stop && !outcome) || (game.outcome ? !outcome : !filled)} onClick={props.onFinish}>{t.result}</button>
      )}
    </footer>
  );
}
