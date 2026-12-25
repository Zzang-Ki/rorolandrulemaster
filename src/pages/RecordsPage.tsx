import { useState } from "react";
import { useStore } from "../app/store";
import type { PlayRecord } from "../core/session";
import { ko } from "../ko";
import { Page, PlayerTag, Sheet } from "../ui/bits";
import { ResultView } from "../ui/ResultView";

const dateText = (iso: string) =>
  new Intl.DateTimeFormat("ko", { year: "numeric", month: "long", day: "numeric", weekday: "short" }).format(new Date(iso));

export function RecordsPage({ gameId, onBack }: { gameId?: string; onBack: () => void }) {
  const { records, games, write, toast } = useStore();
  const [open, setOpen] = useState<PlayRecord | null>(null);
  const t = ko.records;
  const mine = gameId ? records.filter((record) => record.gameId === gameId) : records;
  const name = (record: PlayRecord) => games.find((game) => game.id === record.gameId)?.name ?? record.gameName;

  const remove = async (record: PlayRecord) => {
    setOpen(null);
    if (await write((db) => db.delete("records", record.id))) {
      toast({ text: t.deleted, action: { label: ko.common.undo, run: () => void write((db) => db.put("records", record)) } });
    }
  };

  return (
    <Page title={gameId ? `${games.find((game) => game.id === gameId)?.name ?? ""} ${t.title}` : t.title} onBack={onBack}>
      {mine.length ? (
        <ul className="records">
          {mine.map((record) => (
            <li key={record.id}>
              <button className="record" onClick={() => setOpen(record)}>
                <span className="record-date">{dateText(record.playedAt)}</span>
                {!gameId && <b>{name(record)}</b>}
                <span className="record-who">
                  {record.summary
                    ? record.summary.standings.filter((s) => s.rank === 1).map((s) => {
                        const player = record.players.find((one) => one.id === s.playerId);
                        return player && <PlayerTag key={s.playerId} player={player} />;
                      })
                    : t.played}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="nothing"><h3>{t.empty}</h3><p>{t.emptyBody}</p></div>
      )}
      {open && (
        <Sheet title={`${name(open)}, ${dateText(open.playedAt)}`} onClose={() => setOpen(null)} wide={!!open.summary}>
          <ResultView record={open} />
          <footer className="sheet-foot"><button className="button" onClick={() => remove(open)}>{t.delete}</button></footer>
        </Sheet>
      )}
    </Page>
  );
}
