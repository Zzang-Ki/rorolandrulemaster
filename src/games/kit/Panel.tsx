import { useEffect, useRef, useState } from "react";
import { ko } from "../../ko";
import { Chip, Stepper } from "../../ui/bits";
import { Icon, type IconName } from "../../ui/Icon";
import { calc, isSum, minus, show, type } from "./calc";
import type { Field, Value, View } from "./define";
import { maxOf } from "./score";

const t = ko.sheet;

interface Props {
  field: Field;
  view: View;
  unit: string | null;
  value: Value | undefined;
  /** 이 칸이 주는 점수. 적은 수와 같으면 null */
  points: number | null;
  onChange: (value: Value | undefined, typing?: boolean) => void;
  onNext?: () => void;
}

/** 누른 칸 하나를 적는 자리 */
export function Panel(props: Props) {
  const { field, view, unit, points, onNext } = props;
  return (
    <aside className="kit-panel" aria-label={field.label}>
      <header>
        <h2>{unit !== null && view.units.length > 1 && <span>{view.name(unit)}</span>} {field.label}</h2>
        {(field.hint || field.page !== undefined) && <p className="hint">{field.hint} {field.page !== undefined && <small>{t.page(field.page)}</small>}</p>}
      </header>
      <Editor {...props} />
      <footer>
        {points !== null && <output className="kit-points">{t.points(points)}</output>}
        <button className="button" disabled={!onNext} onClick={onNext}>{t.next}<Icon name="next" size={30} /></button>
      </footer>
    </aside>
  );
}

function Editor(props: Props) {
  const { field, view, unit, value, onChange } = props;
  switch (field.kind) {
    case "number":
      return <Keypad {...props} />;
    case "count": {
      const [min, max] = [field.min ?? 0, maxOf(field, view)];
      if (max - min > 15) return <Keypad {...props} />;
      return (
        <div className="kit-numbers">
          {Array.from({ length: max - min + 1 }, (_, i) => min + i).map((n) => <Chip key={n} on={value === n} onClick={() => onChange(value === n ? undefined : n)}>{minus(n)}</Chip>)}
        </div>
      );
    }
    case "toggle":
      return (
        <div className="kit-choices">
          <Chip on={value === true} onClick={() => onChange(true)}>{t.yes}</Chip>
          <Chip on={value !== true} onClick={() => onChange(undefined)}>{t.no}</Chip>
        </div>
      );
    case "choice":
      return (
        <div className="kit-choices">
          {field.choices!.filter((one) => !one.when || one.when(view)).map((one) => <Chip key={one.id} on={value === one.id} onClick={() => onChange(value === one.id ? undefined : one.id)}>{one.label}</Chip>)}
        </div>
      );
    case "picks": {
      const picked = (value as string[]) ?? [];
      return (
        <div className={`kit-numbers${field.choices!.length > 16 ? " five" : ""}`}>
          {field.choices!.map((one) => (
            <Chip key={one.id} on={picked.includes(one.id)} onClick={() => onChange(picked.includes(one.id) ? picked.filter((id) => id !== one.id) : [...picked, one.id])}>{one.label}</Chip>
          ))}
        </div>
      );
    }
    case "parts": {
      const parts = (value as Record<string, number>) ?? {};
      return (
        <div className="kit-parts">
          {field.parts!.map((one) => <Stepper key={one.id} label={one.label} value={parts[one.id] ?? 0} min={0} max={one.max ?? 99} onChange={(next) => onChange({ ...parts, [one.id]: next })} />)}
        </div>
      );
    }
    case "people":
    case "order":
      return <div className="kit-choices"><Pickers {...{ field, view, unit, value, onChange }} /></div>;
    case "auto":
      return null;
  }
}

/** 사람 고르기. order면 누른 차례가 함께 보인다. */
export function Pickers({ field, view, unit, value, onChange }: Pick<Props, "field" | "view" | "unit" | "value" | "onChange">) {
  const picked = (value as string[]) ?? [];
  const max = maxOf(field, view);
  const press = (id: string) => {
    if (picked.includes(id)) return onChange(picked.filter((one) => one !== id));
    onChange(max === 1 ? [id] : picked.length < max ? [...picked, id] : [...picked.slice(1), id]);
  };
  const among = field.among?.(view);
  return view.units.filter((one) => !(field.others && one.id === unit) && (!among || among.includes(one.id))).map((one) => {
    const at = picked.indexOf(one.id);
    return <Chip key={one.id} label={`${field.label} ${one.name}`} on={at >= 0} onClick={() => press(one.id)}>{field.kind === "order" && at >= 0 && <small>{at + 1}</small>}{one.name}</Chip>;
  });
}

function Keypad({ field, value, onChange }: Props) {
  const text = value === undefined ? "" : String(value);
  /** 이미 적힌 칸을 새로 누르면 첫 숫자가 덧붙지 않고 바꿔 쓴다 */
  const [fresh, setFresh] = useState(true);
  const press = (key: string) => {
    const next = type(fresh && /\d/.test(key) ? "" : text, key);
    const typing = !fresh;
    setFresh(false);
    if (next !== text) onChange(next || undefined, typing);
  };
  const onKey = useRef<(event: KeyboardEvent) => void>(() => {});
  useEffect(() => {
    onKey.current = (event) => {
      if (event.target instanceof HTMLInputElement || event.ctrlKey || event.metaKey || event.altKey) return;
      if (/^\d$/.test(event.key) || event.key === "+" || (event.key === "-" && field.minus) || (event.key === "*" && field.times)) press(event.key);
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
  const signs: { key: string; label: string; icon: IconName }[] = [
    { key: "erase", label: t.erase, icon: "erase" },
    { key: "+", label: t.plus, icon: "plus" },
    ...(field.times ? [{ key: "*", label: t.times, icon: "x" as const }] : []),
    ...(field.minus ? [{ key: "-", label: t.minus, icon: "minus" as const }] : []),
  ];
  return (
    <>
      <output className="kit-typed">
        {isSum(text) && <small>{show(text)}</small>}
        <b>{text ? (isSum(text) ? minus(calc(text)) : show(text)) : <i className="caret" />}</b>
        {field.unit && text && <span>{field.unit}</span>}
      </output>
      <div className="kit-keys">
        <div>{["7", "8", "9", "4", "5", "6", "1", "2", "3", "0"].map((key) => <button key={key} onClick={() => press(key)}>{key}</button>)}</div>
        <div>{signs.map(({ key, label, icon }) => <button key={key} aria-label={label} data-sound={key === "erase" ? "down" : undefined} onClick={() => press(key)}><Icon name={icon} size={40} /></button>)}</div>
      </div>
    </>
  );
}
