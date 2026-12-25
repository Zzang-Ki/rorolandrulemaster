import { useRef, useState } from "react";
import { handedOptions, openFaq, swap } from "../app/nav";
import { useStore } from "../app/store";
import { newId } from "../core/db";
import type { Game } from "../core/library";
import { colorOf, nextColor, PLAYER_COLORS } from "../core/players";
import { change, finish, startSession, undo, upgrade, type PlayRecord, type Session } from "../core/session";
import type { GameModule, PlayContext, Player } from "../games/types";
import { ko } from "../ko";
import { Chip, Page, PlayerTag } from "../ui/bits";
import { ResultView } from "../ui/ResultView";
import { useWakeLock } from "../ui/useWakeLock";

const now = () => new Date().toISOString();

export function PlayView({ game, module, onBack }: { game: Game; module: GameModule; onBack: () => void }) {
  const { sessions, write, toast } = useStore();
  const t = ko.play;
  // 누를 때마다 바로 보이도록 진행 상태는 화면이 들고, 저장은 뒤따라간다
  const [session, setSession] = useState<Session | null>(() => {
    const saved = sessions.find((one) => one.gameId === game.id);
    return saved ? upgrade(saved, module) : null;
  });
  const latest = useRef(session);
  const [record, setRecord] = useState<PlayRecord | null>(null);
  const [lastContext, setLastContext] = useState<PlayContext | null>(null);
  useWakeLock(session !== null);

  const keep = (next: Session) => {
    latest.current = next;
    setSession(next);
    void write((db) => db.put("sessions", next));
  };
  const begin = (context: PlayContext) => {
    setRecord(null);
    keep(startSession(module, game, context, now(), newId()));
  };

  if (record) {
    return (
      <Page
        title={`${game.name} ${t.result}`}
        onBack={onBack}
        actions={
          <>
            {lastContext && <button className="button" onClick={() => begin(lastContext)}>{t.again}</button>}
            <button className="button" onClick={() => swap("#/")}>{t.home}</button>
          </>
        }
      >
        <ResultView record={record} />
      </Page>
    );
  }
  if (!session) return <Starter game={game} module={module} onBack={onBack} onStart={begin} />;

  const context: PlayContext = { players: session.players, options: session.options };
  const summary = module.summarize(session.state, context);
  const { Screen } = module;

  const end = async () => {
    const current = latest.current!;
    const result = finish(current, module, now());
    const saved = await write(async (db) => {
      const tx = db.transaction(["records", "sessions"], "readwrite");
      await Promise.all([tx.objectStore("records").put(result), tx.objectStore("sessions").delete(current.id), tx.done]);
    });
    if (!saved) return;
    setLastContext(context);
    setRecord(result);
    setSession(null);
  };
  const quit = async () => {
    const current = latest.current!;
    if (!(await write((db) => db.delete("sessions", current.id)))) return;
    setSession(null);
    toast({ text: t.quitDone, action: { label: ko.common.undo, run: () => keep(current) } });
  };

  return (
    <main className="page play">
      <header className="page-head">
        <button className="button back" onClick={onBack}><span aria-hidden="true">←</span> {ko.common.back}</button>
        <h1>{game.name}</h1>
        <div className="page-actions">
          <button className="button" disabled={!session.past.length} onClick={() => keep(undo(latest.current!, now()))}>↶ {ko.common.undo}</button>
          <button className="button accent" onClick={openFaq}>{ko.game.faq}</button>
          <button className="button quiet" onClick={quit}>{t.quit}</button>
        </div>
      </header>
      <div className="page-body">
        <Screen
          state={session.state}
          context={context}
          summary={summary}
          onChange={(state) => keep(change(latest.current!, state, now()))}
          onFinish={() => void end()}
        />
      </div>
    </main>
  );
}

function Starter({ game, module, onBack, onStart }: { game: Game; module: GameModule; onBack: () => void; onStart: (context: PlayContext) => void }) {
  const { players: saved, write } = useStore();
  const t = ko.play;
  const [seats, setSeats] = useState<Player[]>([]);
  const [options, setOptions] = useState<string[]>(handedOptions);
  const [name, setName] = useState("");
  const min = game.players?.min ?? 1;
  const max = game.players?.max ?? Infinity;
  const colors = seats.map((seat) => seat.color);
  const waiting = saved.filter((one) => !seats.some((seat) => seat.id === one.id));

  const sit = (player: { id: string; name: string; color: string }) =>
    setSeats([...seats, { id: player.id, name: player.name, color: colors.includes(player.color) ? nextColor(colors) : player.color }]);
  const addName = () => {
    const clean = name.trim();
    if (!clean) return;
    setName("");
    if (seats.some((seat) => seat.name === clean)) return;
    sit(saved.find((one) => one.name === clean) ?? { id: newId(), name: clean, color: nextColor(colors) });
  };
  const recolor = (id: string) =>
    setSeats(seats.map((seat) => {
      if (seat.id !== id) return seat;
      const from = PLAYER_COLORS.findIndex((color) => color.id === seat.color);
      const next = PLAYER_COLORS.map((_, i) => PLAYER_COLORS[(from + 1 + i) % PLAYER_COLORS.length]).find((color) => !colors.includes(color.id));
      return next ? { ...seat, color: next.id } : seat;
    }));
  const start = async () => {
    const at = now();
    await write(async (db) => {
      const tx = db.transaction("players", "readwrite");
      await Promise.all([...seats.map((seat) => tx.store.put({ ...seat, updatedAt: at })), tx.done]);
    });
    onStart({ players: seats, options });
  };

  return (
    <Page title={`${game.name} ${t.who}`} onBack={onBack}>
      <div className="starter">
        <section>
          {waiting.length > 0 && (
            <div className="chips wrap">
              {waiting.map((one) => <Chip key={one.id} on={false} onClick={() => sit(one)}>{one.name}</Chip>)}
            </div>
          )}
          <form className="row" onSubmit={(event) => { event.preventDefault(); addName(); }}>
            <input className="search" value={name} maxLength={10} placeholder={t.name} aria-label={t.name} onChange={(event) => setName(event.target.value)} />
            <button className="button" disabled={!name.trim()}>{t.add}</button>
          </form>
          {!!module.options?.length && (
            <>
              <h2>{ko.setup.options}</h2>
              <div className="chips wrap">
                {module.options.map((option) => (
                  <Chip key={option.id} on={options.includes(option.id)} onClick={() => setOptions(options.includes(option.id) ? options.filter((id) => id !== option.id) : [...options, option.id])}>{option.name}</Chip>
                ))}
              </div>
            </>
          )}
        </section>
        <section>
          <ol className="seats">
            {seats.map((seat) => (
              <li key={seat.id}>
                <button className="swatch" aria-label={t.color(seat.name)} style={{ background: colorOf(seat.color).value }} onClick={() => recolor(seat.id)} />
                <PlayerTag player={seat} big />
                <button className="round" aria-label={t.remove(seat.name)} onClick={() => setSeats(seats.filter((one) => one.id !== seat.id))}>✕</button>
              </li>
            ))}
          </ol>
          {seats.length < min && <p className="hint">{t.needMore(min)}</p>}
          {seats.length > max && <p className="hint">{t.tooMany(max)}</p>}
          <button className="button primary big" disabled={seats.length < min || seats.length > max} onClick={start}>{t.start}</button>
        </section>
      </div>
    </Page>
  );
}
