import { useRef, useState } from "react";
import { go, handedOptions, openFaq } from "../app/nav";
import { useStore } from "../app/store";
import { newId } from "../core/db";
import type { Game } from "../core/library";
import { gameHash } from "../core/route";
import { change, finish, startSession, undo, upgrade, type PlayRecord, type Session } from "../core/session";
import type { GameModule, PlayContext, Player } from "../games/types";
import { ko } from "../ko";
import { Chip, Page, Popover, Tile } from "../ui/bits";
import { Icon } from "../ui/Icon";
import { People } from "../ui/People";
import { ResultScreen } from "../ui/ResultScreen";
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

  if (record) return <ResultScreen record={record} onAgain={lastContext ? () => begin(lastContext) : undefined} />;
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
    <Page
      gameId={game.id} title={game.name} sub={module.status?.(session.state)} onBack={onBack} className="play"
      actions={
        <>
          <Tile icon="undo" disabled={!session.past.length} onClick={() => keep(undo(latest.current!, now()))}>{ko.common.undo}</Tile>
          <Tile icon="box" onClick={() => go(gameHash(game.id, "setup"))}>{ko.game.setup}</Tile>
          <Tile icon="ask" onClick={openFaq}>{ko.game.faq}</Tile>
          <Popover className="tile" align="right" button={() => <><Icon name="dots" />{ko.game.more}</>}>
            {() => <div className="options"><button className="chip" onClick={() => void quit()}>{t.quit}</button></div>}
          </Popover>
        </>
      }
    >
      <Screen
        state={session.state}
        context={context}
        summary={summary}
        onChange={(state) => keep(change(latest.current!, state, now()))}
        onFinish={() => void end()}
      />
    </Page>
  );
}

function Starter({ game, module, onBack, onStart }: { game: Game; module: GameModule; onBack: () => void; onStart: (context: PlayContext) => void }) {
  const { write } = useStore();
  const t = ko.play;
  const [seats, setSeats] = useState<Player[]>([]);
  const [options, setOptions] = useState<string[]>(handedOptions);
  const min = game.players?.min ?? 1;
  const max = game.players?.max ?? Infinity;
  const start = async () => {
    const at = now();
    await write(async (db) => {
      const tx = db.transaction("players", "readwrite");
      await Promise.all([...seats.map((seat) => tx.store.put({ ...seat, updatedAt: at })), tx.done]);
    });
    onStart({ players: seats, options });
  };

  return (
    <Page gameId={game.id} title={game.name} sub={ko.game.start} onBack={onBack} className="starter">
      <People title={t.who} seats={seats} onChange={setSeats} />
      {!!module.options?.length && (
        <section className="people">
          <h2>{ko.setup.options}</h2>
          <div className="people-names">
            {module.options.map((option) => (
              <Chip key={option.id} on={options.includes(option.id)} onClick={() => setOptions(options.includes(option.id) ? options.filter((id) => id !== option.id) : [...options, option.id])}>{option.name}</Chip>
            ))}
          </div>
        </section>
      )}
      <footer className="log-foot">
        <p className="hint">{seats.length < min ? t.needMore(min) : seats.length > max ? t.tooMany(max) : ko.common.people(seats.length)}</p>
        <button className="button primary save" disabled={seats.length < min || seats.length > max} onClick={() => void start()}><Icon name="play" size={32} />{t.start}</button>
      </footer>
    </Page>
  );
}
