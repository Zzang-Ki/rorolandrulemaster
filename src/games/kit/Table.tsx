import { useEffect, useRef, useState } from "react";
import { ko } from "../../ko";
import { cellText, plainPoints } from "./cell";
import { minus } from "./calc";
import type { Field, Section, SheetGame, State, Value, View } from "./define";
import { Panel } from "./Panel";
import { fieldsOf, pointsOf, sectionTotal, valueOf, type Ranking } from "./score";

const t = ko.sheet;
/** 줄마다 하나씩 있는 공용 칸은 공용 값에 이 이름으로 담는다 */
export const commonId = (field: Field) => `${field.id}:common`;

export interface SectionProps {
  game: SheetGame;
  section: Section;
  view: View;
  state: State;
  round: number | null;
  ranks: Ranking;
  scored: boolean;
  set: (unit: string | null, field: Field, value: Value | undefined, typing?: boolean) => void;
}

interface At {
  field: Field;
  unit: string | null;
  common?: boolean;
}
const same = (a: At | undefined, b: At) => a?.field.id === b.field.id && a.unit === b.unit;

/** 종이 점수표처럼 줄은 항목, 칸은 사람. 누른 칸을 오른쪽 판에서 적는다. 항목이 하나뿐이면 사람을 아래로 세운다. */
export function Table({ game, section, view, state, round, ranks, scored, set }: SectionProps) {
  const fields = fieldsOf(section, view);
  const own = fields.filter((field) => !field.shared);
  const { units } = view;
  const single = own.length === 1 && units.length > 1 && !section.common;
  const common = section.common && ((field: Field): Field => ({
    id: commonId(field), label: `${field.label} ${section.common!.label}`, kind: "number", shared: true, max: section.common!.max, page: section.common!.page, hint: section.common!.hint,
  }));

  const spots: At[] = [
    ...fields.filter((field) => field.shared && field.kind !== "auto").map((field) => ({ field, unit: null })),
    ...(common ? own.filter((field) => field.kind === "number").map((field) => ({ field: common(field), unit: null, common: true })) : []),
    ...units.flatMap((unit) => own.filter((field) => field.kind !== "auto").map((field) => ({ field, unit: unit.id }))),
  ];
  const valueAt = (at: At) => valueOf(state, { round, unit: at.unit }, at.field);
  const [chosen, setChosen] = useState<{ field: string; unit: string | null } | null>(null);
  const active = spots.find((at) => at.field.id === chosen?.field && at.unit === chosen.unit) ?? spots.find((at) => valueAt(at) === undefined) ?? spots[0];
  const index = spots.indexOf(active);
  const next = spots[index + 1];
  const choose = (at: At) => setChosen({ field: at.field.id, unit: at.unit });

  const tap = (at: At) => {
    choose(at);
    if (at.field.kind === "toggle") set(at.unit, at.field, !valueAt(at));
  };
  const rankOf = new Map(ranks.list.map((one) => [one.unit.id, one.rank]));
  const started = ranks.list.some((one) => one.total !== 0);
  const Total = ({ id }: { id: string }) => (
    <b className="kit-total">
      {minus(view.total(id))}
      {started && units.length > 1 && <small className={rankOf.get(id) === 1 ? "first" : ""}>{t.rank(rankOf.get(id)!)}</small>}
    </b>
  );
  const cell = (at: At, name: string) => {
    const { field, unit } = at;
    const text = cellText(field, valueAt(at), view, unit);
    const worth = scored && unit !== null && !plainPoints(field) && field.kind !== "auto" && text !== null ? pointsOf(field, view, unit) : null;
    const points = worth !== null && minus(worth) !== text ? worth : null;
    if (field.kind === "auto") return <span key={`${unit}`} className="kit-cell auto">{text}</span>;
    return (
      <button
        key={`${field.id} ${unit}`} className={`kit-cell${same(active, at) ? " active" : ""}${at.common ? " common" : ""}${text === null ? " empty" : ""} ${field.kind}`}
        aria-label={`${name} ${field.label}`.trim()} aria-current={same(active, at) || undefined} onClick={() => tap(at)}
      >
        <span>{text ?? (same(active, at) && (field.kind === "number") ? <i className="caret" /> : "")}</span>
        {points !== null && <small>{t.points(points)}</small>}
      </button>
    );
  };

  // 컴퓨터에서는 Enter로 다음 칸
  const onKey = useRef<(event: KeyboardEvent) => void>(() => {});
  useEffect(() => {
    onKey.current = (event) => {
      if (event.key === "Enter" && next && !(event.target instanceof HTMLInputElement)) {
        choose(next);
        event.preventDefault();
      }
    };
  });
  useEffect(() => {
    const listen = (event: KeyboardEvent) => onKey.current(event);
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, []);
  const area = useRef<HTMLDivElement>(null);
  useEffect(() => {
    area.current?.querySelector(".active")?.scrollIntoView?.({ block: "nearest" });
  }, [index]);

  return (
    <div className="kit-split">
      <div className="kit-left">
        {single ? (
          <div className="kit-list" ref={area} role="group" aria-label={ko.play.table}>
            {fields.filter((field) => field.shared).map((field) => (
              <div key={field.id} className="kit-line shared"><span className="kit-label">{field.label}</span>{cell({ field, unit: null }, "")}</div>
            ))}
            {units.map((unit) => (
              <div key={unit.id} className="kit-line">
                <span className="kit-name">{unit.name}</span>
                {cell({ field: own[0], unit: unit.id }, unit.name)}
                {scored && (game.rounds || !plainPoints(own[0])) && <Total id={unit.id} />}
                {scored && !(game.rounds || !plainPoints(own[0])) && started && <b className={`rank${rankOf.get(unit.id) === 1 ? " first" : ""}`}>{t.rank(rankOf.get(unit.id)!)}</b>}
              </div>
            ))}
          </div>
        ) : (
          <div
            className={`kit-table${units.length > 5 ? " many" : ""}`} ref={area} role="group" aria-label={ko.play.table}
            style={{ gridTemplateColumns: `${units.length > 5 ? 214 : 270}px ${common ? "104px " : ""}repeat(${units.length}, minmax(0, 1fr))` }}
          >
            <div className="kit-row head">
              <span />
              {common && <span className="kit-name">{section.common!.label}</span>}
              {units.map((unit) => <span key={unit.id} className="kit-name">{unit.name}</span>)}
            </div>
            {fields.map((field) => (
              <div key={field.id} className={`kit-row${field.shared ? " shared" : ""}`}>
                <span className="kit-label">{field.label}</span>
                {field.shared ? cell({ field, unit: null }, "") : (
                  <>
                    {common && (field.kind === "number" ? cell({ field: common(field), unit: null, common: true }, "") : <span />)}
                    {units.map((unit) => cell({ field, unit: unit.id }, unit.name))}
                  </>
                )}
              </div>
            ))}
            {scored && (
              <div className="kit-row foot">
                <span className="kit-label">{game.rounds && round !== null ? t.round(round + 1, game.rounds.name ?? "라운드") : t.total}</span>
                {common && <span />}
                {units.map((unit) => (round === null ? <Total key={unit.id} id={unit.id} /> : <b key={unit.id} className="kit-total">{minus(sectionTotal(section, view, unit.id))}</b>))}
              </div>
            )}
          </div>
        )}
      </div>
      {active && (
        <Panel
          key={`${active.field.id} ${active.unit}`} field={active.field} view={view} unit={active.unit} value={valueAt(active)}
          points={scored && active.unit !== null && !plainPoints(active.field) ? pointsOf(active.field, view, active.unit) : null}
          onChange={(value, typing) => { choose(active); set(active.unit, active.field, value, typing); }}
          onNext={next && (() => choose(next))}
        />
      )}
    </div>
  );
}
