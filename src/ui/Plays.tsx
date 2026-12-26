import { useState } from "react";
import { go } from "../app/nav";
import { useStore } from "../app/store";
import { placesOf, type Place } from "../core/log";
import { gameHash } from "../core/route";
import type { PlayRecord } from "../core/session";
import type { ResultDetail } from "../games/types";
import { ko } from "../ko";
import { Sheet } from "./bits";
import { ScoreTable } from "./ScoreTable";

const format = (options: Intl.DateTimeFormatOptions) => (iso: string) => new Intl.DateTimeFormat("ko", options).format(new Date(iso));
export const dayText = format({ month: "long", day: "numeric" });
const weekday = format({ weekday: "short" });
const year = (iso: string) => new Date(iso).getFullYear();
const fullDay = (iso: string) => (year(iso) === new Date().getFullYear() ? dayText(iso) : `${year(iso)}년 ${dayText(iso)}`);

/** 등수, 이름, 점수 한 묶음: "1등 가영 230점" */
export function PlaceTag({ place }: { place: Place }) {
  return (
    <span className={`place ${place.tone}`}>
      {place.label && <b className="place-label">{place.label}</b>}
      <span className="place-name">{place.player.name}</span>
      {place.points !== null && <b className="place-points">{ko.records.points(place.points)}</b>}
    </span>
  );
}

/** 끝난 판들. 한 줄이 한 판이고, 누르면 자세히 보고 고치거나 지울 수 있다. */
export function Plays({ records }: { records: PlayRecord[] }) {
  const { write, toast } = useStore();
  const [openId, setOpenId] = useState<string | null>(null);
  const t = ko.records;
  const open = records.find((record) => record.id === openId);
  const remove = async (record: PlayRecord) => {
    setOpenId(null);
    if (await write((db) => db.delete("records", record.id))) {
      toast({ text: t.deleted, action: { label: ko.common.undo, run: () => void write((db) => db.put("records", record)) } });
    }
  };
  return (
    <>
      <ul className="plays">
        {records.map((record) => {
          const places = placesOf(record);
          const shown = places.length > 5 ? places.slice(0, 4) : places;
          return (
            <li key={record.id}>
              <button className="play-row" onClick={() => setOpenId(record.id)}>
                <span className="play-date">{fullDay(record.playedAt)} <small>{weekday(record.playedAt)}</small></span>
                {shown.map((place) => <PlaceTag key={place.player.id} place={place} />)}
                {places.length > shown.length && <span className="place">{t.others(places.length - shown.length)}</span>}
                {!places.length && <span className="place">{t.played}</span>}
              </button>
            </li>
          );
        })}
      </ul>
      {open && (
        <Sheet title={`${open.gameName}, ${fullDay(open.playedAt)}`} onClose={() => setOpenId(null)} wide={!!open.summary?.breakdown.length}>
          <PlaceList record={open} />
          {open.summary && <ScoreTable record={open} />}
          {open.details && <Details of={open.details} />}
          <footer className="sheet-foot">
            <button className="button quiet" data-sound="erase" onClick={() => void remove(open)}>{t.delete}</button>
            {open.kind === "log" && <button className="button" onClick={() => go(`${gameHash(open.gameId, "log")}/${open.id}`)}>{t.edit}</button>}
          </footer>
        </Sheet>
      )}
    </>
  );
}

/** 역할이나 끝난 까닭처럼 점수가 아닌 결과 */
export const Details = ({ of }: { of: ResultDetail[] }) => (
  <dl className="details">{of.map((one) => <div key={one.label}><dt>{one.label}</dt><dd>{one.text}</dd></div>)}</dl>
);

/** 결과 화면과 자세히 보기에서 쓰는 세로 목록 */
export function PlaceList({ record }: { record: PlayRecord }) {
  const places = placesOf(record);
  if (!places.length) return <p className="hint">{ko.records.played}</p>;
  const scored = record.summary || record.log?.scores;
  return (
    <ol className={`place-list${places.length > 4 ? " two" : ""}`}>
      {places.map((place) => (
        <li key={place.player.id} className={place.tone}>
          <b className="place-label">{place.label}</b>
          <span className="place-name">{place.player.name}</span>
          {place.points !== null ? <b className="place-points">{ko.records.points(place.points)}</b> : scored && <small>{ko.records.noPoints}</small>}
        </li>
      ))}
    </ol>
  );
}
