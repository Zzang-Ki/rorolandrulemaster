import { useEffect, useState } from "react";
import { swap } from "../app/nav";
import { play } from "../app/sound";
import { headline } from "../core/log";
import type { PlayRecord } from "../core/session";
import { ko } from "../ko";
import { ART } from "./art";
import { Sheet } from "./bits";
import { Icon } from "./Icon";
import { dayText, Details, PlaceList } from "./Plays";
import { ScoreTable } from "./ScoreTable";

/** 한 판이 끝났을 때. 누가 이겼는지 크게 보여 준다. */
export function ResultScreen({ record, onAgain }: { record: PlayRecord; onAgain?: () => void }) {
  const [table, setTable] = useState(false);
  const { text, won } = headline(record);
  const few = record.players.length <= 3;
  const t = ko.play;
  // 저장 버튼 소리가 끝나자마자 이어서 난다
  useEffect(() => play(won ? "win" : "end", 0.2), [record.id, won]);
  return (
    <main className="result" style={{ backgroundImage: `url(${ART.home})` }}>
      {won && <img src={ART.win} alt="" style={{ height: few ? 340 : record.players.length > 8 ? 130 : 250 }} />}
      <h1>{text}</h1>
      <p>{record.gameName}, {dayText(record.playedAt)}</p>
      <PlaceList record={record} />
      {record.summary?.tieNote && <p className="result-note">{record.summary.tieNote}</p>}
      {record.details && <Details of={record.details} />}
      <div className="result-buttons">
        {onAgain && <button className="button" data-sound={record.kind === "log" ? "card" : "start"} onClick={onAgain}><Icon name="undo" size={32} />{t.again}</button>}
        {!!record.summary?.breakdown.length && <button className="button" onClick={() => setTable(true)}><Icon name="list" size={32} />{t.table}</button>}
        <button className="button primary" data-sound="back" onClick={() => swap("#/")}><Icon name="check" size={32} />{t.home}</button>
      </div>
      {table && <Sheet title={t.table} onClose={() => setTable(false)} wide><ScoreTable record={record} /></Sheet>}
    </main>
  );
}
