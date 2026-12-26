import { useRef, useState } from "react";
import { go, handedOptions, openFaq } from "../app/nav";
import { useStore } from "../app/store";
import { newId } from "../core/db";
import type { Game } from "../core/library";
import { changeRoster, peopleOf, playedNow } from "../core/roster";
import { gameHash } from "../core/route";
import { change, finish, startSession, undo, upgrade, type PlayRecord, type Session } from "../core/session";
import type { GameModule, PlayContext, Player } from "../games/types";
import { ko } from "../ko";
import { Chip, Page, Tile } from "../ui/bits";
import { Icon, SCORING_ICON } from "../ui/Icon";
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
    toast({ text: t.quitDone[game.scoring], action: { label: ko.common.undo, run: () => keep(current) } });
  };

  return (
    <Page
      title={game.name} sub={[ko.game.enter[game.scoring], module.status?.(session.state)].filter(Boolean).join(", ")} onBack={onBack} className="play"
      actions={
        <>
          <Tile icon="undo" disabled={!session.past.length} onClick={() => keep(undo(latest.current!, now()))}>{ko.common.undo}</Tile>
          {module.setup && <Tile icon="box" onClick={() => go(gameHash(game.id, "setup"))}>{ko.game.setup}</Tile>}
          {module.faq && <Tile icon="ask" onClick={openFaq}>{ko.game.faq}</Tile>}
          <Tile icon={game.scoring === "live" ? "stop" : "erase"} onClick={() => void quit()}>{t.quit[game.scoring]}</Tile>
        </>
      }
    >
      <Screen
        state={session.state}
        context={context}
        summary={summary}
        onChange={(state, typing) => keep(change(latest.current!, state, now(), typing))}
        onFinish={() => void end()}
      />
    </Page>
  );
}

function Starter({ game, module, onBack, onStart }: { game: Game; module: GameModule; onBack: () => void; onStart: (context: PlayContext) => void }) {
  const { rosters, records, write } = useStore();
  const t = ko.play;
  const [seats, setSeats] = useState<Player[]>([]);
  const [options, setOptions] = useState<string[]>(handedOptions);
  const min = game.players?.min ?? 1;
  const max = game.players?.max ?? Infinity;
  const start = async () => {
    await write((db) => changeRoster(db, game.id, peopleOf(game.id, rosters, records), playedNow(seats), now()));
    onStart({ players: seats, options });
  };

  return (
    <Page title={game.name} sub={ko.game.enter[game.scoring]} onBack={onBack} className="starter">
      <People gameId={game.id} title={t.who[game.scoring]} seats={seats} onChange={setSeats} />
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
        <button className="button primary save" data-sound={game.scoring === "live" ? "start" : "card"} disabled={seats.length < min || seats.length > max} onClick={() => void start()}><Icon name={SCORING_ICON[game.scoring]} size={32} />{t.start[game.scoring]}</button>
      </footer>
    </Page>
  );
}
