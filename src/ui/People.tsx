import { useState } from "react";
import { useStore } from "../app/store";
import { newId, type Db } from "../core/db";
import { changeRoster, peopleOf, renamePerson } from "../core/roster";
import type { Player } from "../games/types";
import { ko } from "../ko";
import { Chip } from "./bits";
import { Icon } from "./Icon";

const LONGEST_NAME = 10;
const has = (people: Player[], id: string) => people.some((one) => one.id === id);

/** 누가 하는지 이름을 눌러 고른다. 누른 순서가 자리 순서다. 이름은 게임마다 따로 있고, 여기서 고치거나 뺀다. */
export function People({ gameId, title, seats, onChange }: { gameId: string; title: string; seats: Player[]; onChange: (seats: Player[]) => void }) {
  const { rosters, records, write, toast } = useStore();
  const saved = peopleOf(gameId, rosters, records);
  // 이름표에서는 뺐지만 고치는 중인 옛 판에 있던 사람도 보인다
  const [others, setOthers] = useState(seats);
  const people = [...saved];
  for (const one of [...others, ...seats]) if (!has(people, one.id)) people.push(one);

  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [fixing, setFixing] = useState(false);
  const [target, setTarget] = useState<Player | null>(null);
  const t = ko.log;
  const now = () => new Date().toISOString();
  const store = (change: (people: Player[]) => Player[]) => write((db: Db) => changeRoster(db, gameId, saved, change, now()));

  const add = () => {
    const clean = name.trim();
    if (!clean) return;
    setName("");
    setAdding(true); // 여러 명을 이어서 적을 수 있게 칸을 열어 둔다
    const known = people.find((one) => one.name === clean);
    if (known) {
      if (!has(seats, known.id)) onChange([...seats, known]);
      return;
    }
    const player = { id: newId(), name: clean };
    onChange([...seats, player]);
    void store((list) => [...list, player]);
  };

  const fixed = target?.name.trim() ?? "";
  const taken = people.some((one) => one.id !== target?.id && one.name === fixed);
  /** 적던 이름을 저장한다. 비었거나 이미 있는 이름이면 원래대로 둔다. */
  const rename = () => {
    setTarget(null);
    if (!target || !fixed || taken || people.find((one) => one.id === target.id)?.name === fixed) return;
    const change = (list: Player[]) => list.map((one) => (one.id === target.id ? { ...one, name: fixed } : one));
    setOthers(change);
    if (has(seats, target.id)) onChange(change(seats));
    void write((db) => renamePerson(db, gameId, saved, target.id, fixed, now()));
  };
  const remove = async (person: Player) => {
    const at = saved.findIndex((one) => one.id === person.id);
    setTarget(null);
    setOthers(others.filter((one) => one.id !== person.id));
    if (has(seats, person.id)) onChange(seats.filter((seat) => seat.id !== person.id));
    if (people.length === 1) setFixing(false);
    if (at < 0) return;
    if (await store((list) => list.filter((one) => one.id !== person.id))) {
      const undo = () => void store((list) => (has(list, person.id) ? list : [...list.slice(0, at), person, ...list.slice(at)]));
      toast({ text: t.nameRemoved(person.name), action: { label: ko.common.undo, run: undo } });
    }
  };

  return (
    <section className="people">
      <h2>{title}</h2>
      <div className="people-names">
        {people.map((one) => {
          if (!fixing) {
            const on = has(seats, one.id);
            return <Chip key={one.id} on={on} onClick={() => onChange(on ? seats.filter((seat) => seat.id !== one.id) : [...seats, one])}>{one.name}</Chip>;
          }
          if (target?.id === one.id) {
            return (
              <form key={one.id} onSubmit={(event) => { event.preventDefault(); if (fixed && !taken) rename(); }}>
                <input
                  className="field" value={target.name} maxLength={LONGEST_NAME} aria-label={t.nameOf(one.name)} autoFocus
                  onFocus={(event) => event.target.select()} onChange={(event) => setTarget({ ...one, name: event.target.value })}
                />
                <button className="chip" data-sound="save" disabled={!fixed || taken}>{ko.common.save}</button>
                {taken && <span className="people-taken" role="status">{t.nameTaken}</span>}
              </form>
            );
          }
          return (
            <span key={one.id} className="person" role="group" aria-label={one.name}>
              <button type="button" className="chip" aria-label={t.fixName(one.name)} onClick={() => { rename(); setTarget(one); }}>{one.name}<Icon name="pen" size={24} /></button>
              <button type="button" className="chip" data-sound="erase" aria-label={t.removeName(one.name)} onClick={() => void remove(one)}><Icon name="x" size={26} /></button>
            </span>
          );
        })}
        {fixing ? (
          <button type="button" className="plain strong" onClick={() => { rename(); setFixing(false); }}><Icon name="check" size={24} />{t.fixDone}</button>
        ) : adding || !people.length ? (
          <form onSubmit={(event) => { event.preventDefault(); add(); }}>
            <input className="field" value={name} maxLength={LONGEST_NAME} placeholder={t.newName} aria-label={t.newName} autoFocus={adding} onChange={(event) => setName(event.target.value)} />
            <button className="chip" data-sound="save" disabled={!name.trim()}>{t.add}</button>
          </form>
        ) : (
          <button type="button" className="plain" onClick={() => setAdding(true)}><Icon name="plus" size={24} />{t.newName}</button>
        )}
        {!fixing && people.length > 0 && <button type="button" className="plain" onClick={() => { setAdding(false); setFixing(true); }}><Icon name="pen" size={24} />{t.fixNames}</button>}
      </div>
    </section>
  );
}
