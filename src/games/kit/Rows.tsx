import { ko } from "../../ko";
import { Chip } from "../../ui/bits";
import { Icon } from "../../ui/Icon";
import { cellText } from "./cell";
import { minus } from "./calc";
import type { Field, Value, View } from "./define";
import { Pickers } from "./Panel";
import { fieldsOf, maxOf, numberOf, sectionTotal, valueOf } from "./score";
import type { SectionProps } from "./Table";

const t = ko.sheet;

/** 줄마다 한 사람. 적을 것이 적은 게임은 판을 따로 열지 않고 줄에서 바로 누른다. */
export function Rows({ game, section, view, state, round, ranks, scored, set }: SectionProps) {
  const fields = fieldsOf(section, view);
  const shared = fields.filter((field) => field.shared);
  const own = fields.filter((field) => !field.shared);
  const rankOf = new Map(ranks.list.map((one) => [one.unit.id, one.rank]));
  const started = ranks.list.some((one) => one.total !== 0);
  const control = (field: Field, unit: string | null) => (
    <Control key={field.id} field={field} view={view} unit={unit} value={valueOf(state, { round, unit }, field)} onChange={(value) => set(unit, field, value)} />
  );
  return (
    <div className="kit-rows">
      {shared.length > 0 && (
        <div className="kit-questions">
          {shared.map((field) => (
            <section key={field.id} role="group" aria-label={field.label}>
              <h2>{field.label}{(field.hint || field.page !== undefined) && <small>{field.hint} {field.page !== undefined && t.page(field.page)}</small>}</h2>
              <div>{control(field, null)}</div>
            </section>
          ))}
        </div>
      )}
      {own.length > 0 && (
        <ol className={`kit-people${view.units.length > 6 && section.short ? " two" : ""}${own.length > 4 ? " tight" : ""}`}>
          {view.units.map((unit) => {
            const gain = round === null ? null : sectionTotal(section, view, unit.id);
            return (
              <li key={unit.id}>
                {scored && started && <span className={`kit-rank${rankOf.get(unit.id) === 1 ? " first" : ""}`}>{t.rank(rankOf.get(unit.id)!)}</span>}
                <b className="kit-name">{unit.name}</b>
                <div className="kit-controls">{own.map((field) => (
                  <div key={field.id} role="group" aria-label={`${unit.name} ${field.label}`}>
                    {field.kind !== "toggle" && <span className="kit-label">{field.label}</span>}
                    {control(field, unit.id)}
                  </div>
                ))}</div>
                {gain !== null && game.rounds && scored && <span className={`kit-gain${gain < 0 ? " minus" : ""}`}>{t.gain(gain)}</span>}
                {scored && <b className="kit-sum" aria-label={`${unit.name} ${t.total}`}>{minus(view.total(unit.id))}<small>점</small></b>}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

function Control({ field, view, unit, value, onChange }: { field: Field; view: View; unit: string | null; value: Value | undefined; onChange: (value: Value | undefined) => void }) {
  const who = unit === null ? field.label : `${view.name(unit)} ${field.label}`;
  switch (field.kind) {
    case "toggle":
      return <Chip label={who} on={value === true} onClick={() => onChange(!value)}>{unit === null ? t.yes : field.label}</Chip>;
    case "choice":
      return field.choices!.filter((one) => !one.when || one.when(view)).map((one) => (
        <Chip key={one.id} label={`${who} ${one.label}`} on={value === one.id} onClick={() => onChange(value === one.id ? undefined : one.id)}>{one.label}</Chip>
      ));
    case "number":
    case "count": {
      const now = value === undefined ? (field.min ?? 0) : numberOf(value);
      const max = maxOf(field, view);
      return (
        <span className="kit-step">
          <button className="round" data-sound="down" aria-label={t.less(who)} disabled={now <= (field.min ?? 0)} onClick={() => onChange(now - 1)}><Icon name="minus" /></button>
          <output>{minus(now)}</output>
          <button className="round" data-sound="up" aria-label={t.more(who)} disabled={now >= max} onClick={() => onChange(now + 1)}><Icon name="plus" /></button>
        </span>
      );
    }
    case "people":
    case "order":
      return <Pickers field={field} view={view} unit={unit} value={value} onChange={onChange} />;
    case "parts": {
      const parts = (value as Record<string, number>) ?? {};
      return field.parts!.map((one) => (
        <span key={one.id} className="kit-step named">
          <span>{one.label}</span>
          <button className="round" data-sound="down" aria-label={t.less(`${who} ${one.label}`)} disabled={!parts[one.id]} onClick={() => onChange({ ...parts, [one.id]: parts[one.id] - 1 })}><Icon name="minus" /></button>
          <output>{parts[one.id] ?? 0}</output>
          <button className="round" data-sound="up" aria-label={t.more(`${who} ${one.label}`)} disabled={(parts[one.id] ?? 0) >= (one.max ?? 99)} onClick={() => onChange({ ...parts, [one.id]: (parts[one.id] ?? 0) + 1 })}><Icon name="plus" /></button>
        </span>
      ));
    }
    default:
      return <span className="kit-auto">{cellText(field, value, view, unit)}</span>;
  }
}
