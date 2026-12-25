import { useState } from "react";
import { useStore } from "../app/store";
import { newId } from "../core/db";
import type { Player } from "../games/types";
import { ko } from "../ko";
import { Chip } from "./bits";
import { Icon } from "./Icon";

/** 누가 하는지 이름을 눌러 고른다. 누른 순서가 자리 순서다. */
export function People({ title, seats, onChange }: { title: string; seats: Player[]; onChange: (seats: Player[]) => void }) {
  const { players: saved } = useStore();
  // 보고 있는 동안 이름 자리가 바뀌지 않게 처음 순서를 지킨다
  const [people, setPeople] = useState<Player[]>(() => {
    const names = saved.map(({ id, name }) => ({ id, name }));
    return [...seats.filter((seat) => !names.some((one) => one.id === seat.id)), ...names];
  });
  const [adding, setAdding] = useState(people.length === 0);
  const [name, setName] = useState("");
  const t = ko.log;

  const add = () => {
    const clean = name.trim();
    if (!clean) return;
    setName("");
    const known = people.find((one) => one.name === clean);
    if (known) {
      if (!seats.some((seat) => seat.id === known.id)) onChange([...seats, known]);
      return;
    }
    const player = { id: newId(), name: clean };
    setPeople([...people, player]);
    onChange([...seats, player]);
  };

  return (
    <section className="people">
      <h2>{title}</h2>
      <div className="people-names">
        {people.map((one) => {
          const on = seats.some((seat) => seat.id === one.id);
          return <Chip key={one.id} on={on} onClick={() => onChange(on ? seats.filter((seat) => seat.id !== one.id) : [...seats, one])}>{one.name}</Chip>;
        })}
        {adding ? (
          <form onSubmit={(event) => { event.preventDefault(); add(); }}>
            <input className="field" value={name} maxLength={10} placeholder={t.newName} aria-label={t.newName} autoFocus={people.length > 0} onChange={(event) => setName(event.target.value)} />
            <button className="chip" disabled={!name.trim()}>{t.add}</button>
          </form>
        ) : (
          <button className="plain" onClick={() => setAdding(true)}><Icon name="plus" size={24} />{t.newName}</button>
        )}
      </div>
    </section>
  );
}
