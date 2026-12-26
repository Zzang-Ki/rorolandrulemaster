import { useEffect, useRef, useState } from "react";
import { keepDraft, readDraft } from "../app/draft";
import { useStore } from "../app/store";
import { newId } from "../core/db";
import type { Game } from "../core/library";
import { logTypeOf, manyWinners, rankScores, topTie, type Log, type LogType } from "../core/log";
import { changeRoster, peopleOf, playedNow } from "../core/roster";
import type { PlayRecord } from "../core/session";
import type { Player } from "../games/types";
import { ko } from "../ko";
import { ART } from "../ui/art";
import { Chip, Page, Tile } from "../ui/bits";
import { Icon } from "../ui/Icon";
import { People } from "../ui/People";
import { dayText } from "../ui/Plays";
import { ResultScreen } from "../ui/ResultScreen";

const SAME_DAY = 12 * 60 * 60 * 1000;
const LONGEST = 6;
const toDay = (date: Date) => [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
const toNumber = (typed: string | undefined) => (typed && typed !== "-" ? Number(typed) : null);

/** 적는 중인 내용. 다른 화면에 다녀와도 이어서 적게 기기에 남긴다. */
interface Draft {
  seats: Player[];
  type: LogType;
  typed: Record<string, string>;
  tieWinner?: string;
  picked: string[];
  nobody: boolean;
  won: boolean | null;
  day: string;
}

function blank(game: Game, seats: Player[], old?: PlayRecord): Draft {
  const before = old?.log;
  return {
    seats: seats.map(({ id, name }) => ({ id, name })),
    type: before?.type ?? logTypeOf(game),
    typed: Object.fromEntries(Object.entries(before?.scores ?? {}).map(([id, value]) => [id, String(value)])),
    tieWinner: before?.tieWinner,
    picked: before?.type === "rank" ? (before.order ?? []) : (before?.picked ?? []),
    nobody: before?.type === "winner" && !before.picked?.length,
    won: before?.won ?? null,
    day: toDay(old ? new Date(old.playedAt) : new Date()),
  };
}

/** 전용 점수판이 없는 게임에서, 끝난 한 판의 결과를 적는다. 무엇을 묻는지는 게임마다 다르다(info.ts의 result). */
export function LogView({ game, recordId, onBack }: { game: Game; recordId?: string; onBack: () => void }) {
  const { records } = useStore();
  const [done, setDone] = useState<PlayRecord | null>(null);
  const [round, setRound] = useState(0);
  const [fresh, setFresh] = useState(0);
  const [old] = useState(() => records.find((record) => record.id === recordId && record.log));
  // 방금 이 게임을 했으면 같은 사람들로 채워 둔다
  const recent = records.find((record) => record.gameId === game.id && record.players.length > 0 && Date.now() - Date.parse(record.playedAt) < SAME_DAY);
  const seats = done?.players ?? old?.players ?? recent?.players ?? [];

  if (done && round === 0) return <ResultScreen record={done} onAgain={() => setRound(1)} />;
  return (
    <LogForm
      key={fresh} onRestart={() => setFresh(fresh + 1)} game={game} old={old} seats={seats} onBack={onBack}
      onSaved={(record) => {
        if (old) return onBack();
        setDone(record);
        setRound(0);
      }}
    />
  );
}

function LogForm({ game, old, seats: first, onBack, onSaved, onRestart }: { game: Game; old?: PlayRecord; seats: Player[]; onBack: () => void; onSaved: (record: PlayRecord) => void; onRestart: () => void }) {
  const { rosters, records, write, toast } = useStore();
  const t = ko.log;
  const draftId = old?.id ?? game.id;
  const [clean] = useState(() => blank(game, first, old));
  const [kept] = useState(() => readDraft<Draft>(draftId));
  const [now, setNow] = useState<Draft>(kept ?? clean);
  const { seats, type, typed, tieWinner, picked, nobody, won, day } = now;
  const set = (change: Partial<Draft>) => {
    const next = { ...now, ...change };
    setNow(next);
    keepDraft(draftId, next);
  };
  const today = toDay(new Date());

  const ids = seats.map((seat) => seat.id);
  const chosen = picked.filter((id) => ids.includes(id));
  const scores = Object.fromEntries(ids.flatMap((id) => { const value = toNumber(typed[id]); return value === null ? [] : [[id, value]]; }));
  const scored: Log = { type, scores, ...(tieWinner && { tieWinner }) };
  const many = type === "winner" && manyWinners(game);

  const answer = (): Log | null => {
    if (!ids.length) return null;
    switch (type) {
      case "high":
      case "low":
        if (!Object.keys(scores).length) return null;
        return topTie(ids, scored).includes(tieWinner ?? "") ? scored : { type, scores };
      case "winner":
        return chosen.length || (many && nobody) ? { type, picked: chosen } : null;
      case "loser":
        return chosen.length ? { type, picked: chosen } : null;
      case "rank": // 마지막 한 명은 누르지 않아도 안다
        return chosen.length >= Math.max(1, ids.length - 1) ? { type, order: [...chosen, ...ids.filter((id) => !chosen.includes(id))] } : null;
      case "coop":
        return won === null ? null : { type, won };
    }
  };
  const log = answer();

  const save = async () => {
    if (!log) return;
    const at = new Date();
    const keepTime = old && toDay(new Date(old.playedAt)) === day;
    const playedAt = keepTime ? old.playedAt : (day === today ? at : new Date(`${day}T12:00:00`)).toISOString();
    const record: PlayRecord = {
      id: old?.id ?? newId(), gameId: game.id, gameName: game.name, kind: "log", playedAt, updatedAt: at.toISOString(), players: seats, options: [], log,
    };
    const saved = await write(async (db) => {
      await db.put("records", record);
      // 옛 판을 고칠 때는 그 사이에 뺀 이름을 되살리지 않는다
      if (!old) await changeRoster(db, game.id, peopleOf(game.id, rosters, records), playedNow(seats), at.toISOString());
    });
    if (!saved) return;
    keepDraft(draftId, null);
    if (old) toast({ text: t.edited });
    onSaved(record);
  };
  const pick = (id: string) => {
    const next = chosen.includes(id) ? chosen.filter((one) => one !== id) : many || type === "rank" ? [...chosen, id] : [id];
    set({ nobody: false, picked: next });
  };

  return (
    <Page
      title={game.name} sub={old ? t.editTitle : ko.game.enter.result} onBack={onBack} className="log"
      actions={
        <>
          {kept && <Tile icon="undo" onClick={() => { keepDraft(draftId, null); onRestart(); }}>{t.restart}</Tile>}
          <label className="plain date">
            {day === today && `${t.today} `}{dayText(`${day}T12:00:00`)}<Icon name="down" size={22} />
            <input type="date" aria-label={t.date} value={day} max={today} onChange={(event) => event.target.value && set({ day: event.target.value })} onClick={(event) => event.currentTarget.showPicker?.()} />
          </label>
        </>
      }
    >
      <People gameId={game.id} title={t.who} seats={seats} onChange={(next) => set({ seats: next })} />
      {game.custom && (
        <div className="options in-row">
          <Chip on={type === "high"} onClick={() => set({ type: "high" })}>{t.byScore}</Chip>
          <Chip on={type === "winner"} onClick={() => set({ type: "winner" })}>{t.byWinner}</Chip>
        </div>
      )}
      {!seats.length ? (
        <p className="log-empty">{t.noPlayers}</p>
      ) : type === "high" || type === "low" ? (
        <Scores
          seats={seats} typed={typed} log={scored} note={game.resultNote} tieBreak={game.tieBreak}
          onType={(id, value) => set({ typed: { ...typed, [id]: value } })} onTie={(id) => set({ tieWinner: id })} canSave={!!log} onSave={() => void save()}
        />
      ) : (
        <>
          {type === "coop" ? (
            <Question title={t.coop}>
              <Pick on={won === true} mark="crown" onClick={() => set({ won: true })}>{t.coopWon}</Pick>
              <Pick on={won === false} onClick={() => set({ won: false })}>{t.coopLost}</Pick>
            </Question>
          ) : (
            <Question
              title={type === "loser" ? t.loser : type === "rank" ? t.rank : t.winner}
              hint={type === "rank" ? t.rankHint : type === "loser" || !many ? t.winnerOne : game.result === "team" ? t.team : t.winnerMany}
            >
              {seats.map((seat) => {
                const on = chosen.includes(seat.id);
                const order = type === "rank" && on ? chosen.indexOf(seat.id) + 1 : null;
                return <Pick key={seat.id} on={on} mark={on && (order === 1 || type === "winner") ? "crown" : undefined} rank={order} onClick={() => pick(seat.id)}>{seat.name}</Pick>;
              })}
            </Question>
          )}
          <footer className="log-foot">
            {many && <Chip on={nobody} onClick={() => set({ nobody: !nobody, picked: [] })}>{t.nobody}</Chip>}
            <SaveButton disabled={!log} onClick={() => void save()} />
          </footer>
        </>
      )}
    </Page>
  );
}

const SaveButton = ({ disabled, onClick }: { disabled: boolean; onClick: () => void }) => (
  <button className="button primary save" disabled={disabled} onClick={onClick}><Icon name="check" size={32} />{ko.common.save}</button>
);

function Question({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="question">
      <h2>{title} {hint && <small>{hint}</small>}</h2>
      <div className="picks">{children}</div>
    </section>
  );
}

function Pick({ on, mark, rank, onClick, children }: { on: boolean; mark?: "crown"; rank?: number | null; onClick: () => void; children: React.ReactNode }) {
  return (
    <button className={`pick${on ? " on" : ""}`} aria-pressed={on} onClick={onClick}>
      {on && mark && <img src={ART[mark]} alt="" />}
      <span>{children}</span>
      {rank && <small>{rank}등</small>}
    </button>
  );
}

function Scores(props: {
  seats: Player[]; typed: Record<string, string>; log: Log; note?: string; tieBreak?: string;
  onType: (id: string, value: string) => void; onTie: (id: string | undefined) => void; canSave: boolean; onSave: () => void;
}) {
  const { seats, typed, log, onType } = props;
  const t = ko.log;
  const [chosen, setChosen] = useState<string | null>(null);
  /** 이미 적힌 칸을 새로 누르면 첫 숫자가 덧붙지 않고 바꿔 쓴다 */
  const [fresh, setFresh] = useState(true);
  const active = seats.find((seat) => seat.id === chosen)?.id ?? (seats.find((seat) => !typed[seat.id]) ?? seats[0]).id;
  const ids = seats.map((seat) => seat.id);
  const ranks = new Map(rankScores(ids, log).map((one) => [one.id, one.rank]));
  const tie = topTie(ids, log);

  const choose = (id: string) => {
    setChosen(id);
    setFresh(true);
  };
  const press = (key: string) => {
    const now = fresh && /\d/.test(key) ? "" : (typed[active] ?? "");
    setChosen(active);
    setFresh(false);
    if (key === "erase") onType(active, now.slice(0, -1));
    else if (key === "-") onType(active, now.startsWith("-") ? now.slice(1) : `-${now}`);
    else if (now.replace("-", "").length < LONGEST) onType(active, now === "0" || now === "-0" ? now.replace("0", key) : now + key);
  };

  // 컴퓨터에서는 자판으로도 적는다. Enter나 아래 화살표로 다음 사람.
  const onKey = useRef<(event: KeyboardEvent) => void>(() => {});
  useEffect(() => {
    onKey.current = (event) => {
      if (event.target instanceof HTMLInputElement || event.ctrlKey || event.metaKey || event.altKey) return;
      const step = { Enter: 1, ArrowDown: 1, ArrowUp: -1 }[event.key];
      if (step) choose(ids[(ids.indexOf(active) + step + ids.length) % ids.length]);
      else if (/^\d$/.test(event.key) || event.key === "-") press(event.key);
      else if (event.key === "Backspace") press("erase");
      else return;
      event.preventDefault();
    };
  });
  useEffect(() => {
    const listen = (event: KeyboardEvent) => onKey.current(event);
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, []);

  return (
    <div className="scores">
      <div className="scores-left">
        <ol className="score-rows">
          {seats.map((seat) => {
            const rank = ranks.get(seat.id);
            const value = typed[seat.id] ?? "";
            return (
              <li key={seat.id}>
                <button className={`score-row${seat.id === active ? " active" : ""}`} aria-label={t.scoreOf(seat.name)} aria-current={seat.id === active || undefined} onClick={() => choose(seat.id)}>
                  <span className="score-name">{seat.name}</span>
                  {rank && <b className={`rank${rank === 1 ? " first" : ""}`}>{rank}등</b>}
                  <output className={value.length > 4 ? "long" : ""}>{value ? value.replace("-", "−") : seat.id === active && <i className="caret" />}</output>
                </button>
              </li>
            );
          })}
        </ol>
        {tie.length > 0 && (
          <div className="tie">
            <span>{t.tie}</span>
            {tie.map((id) => <Chip key={id} on={log.tieWinner === id} onClick={() => props.onTie(id)}>{seats.find((seat) => seat.id === id)!.name}</Chip>)}
            <Chip on={!log.tieWinner || !tie.includes(log.tieWinner)} onClick={() => props.onTie(undefined)}>{t.tieBoth}</Chip>
          </div>
        )}
        <div className="hint">
          <p>{log.type === "low" ? t.low : t.high}</p>
          {props.note && <p>{props.note}</p>}
          {props.tieBreak && <p>{props.tieBreak}</p>}
        </div>
      </div>
      <div className="scores-right">
        <div className="keypad">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "-", "0", "erase"].map((key) => (
            <button key={key} data-sound={key === "erase" ? "down" : undefined} aria-label={key === "-" ? t.keys.minus : key === "erase" ? t.keys.erase : undefined} onClick={() => press(key)}>
              {key === "erase" ? <Icon name="erase" size={42} /> : key === "-" ? <Icon name="minus" size={42} /> : key}
            </button>
          ))}
        </div>
        <SaveButton disabled={!props.canSave} onClick={props.onSave} />
      </div>
    </div>
  );
}
