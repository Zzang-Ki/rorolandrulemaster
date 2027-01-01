import { useState } from "react";
import { renameInDrafts } from "../app/draft";
import { useStore } from "../app/store";
import { newId } from "../core/db";
import { inOrder, nameInUse, renamed, renamePerson } from "../core/people";
import type { Player } from "../games/types";
import { ko } from "../ko";
import { Chip } from "./bits";
import { Icon } from "./Icon";

const LONGEST_NAME = 10;
const has = (people: Player[], name: string) => people.some((one) => one.name === name);
const without = (people: Player[], name: string) => people.filter((one) => one.name !== name);

/**
 * 누가 하는지 이름을 눌러 고른다. 누른 순서가 자리 순서다. 이름은 모든 게임이 함께 쓰고, 여기서 고치거나 뺀다.
 * 옛 판의 id는 이름표의 id와 다를 수 있어서 사람은 이름으로 견준다.
 */
export function People({ gameId, title, seats, onChange }: { gameId: string; title: string; seats: Player[]; onChange: (seats: Player[]) => void }) {
  const { people: saved, records, sessions, write, toast } = useStore();
  // 이름표에서는 뺐지만 고치는 중인 옛 판에 있던 사람도 보인다
  const [others, setOthers] = useState(seats);
  // 고치는 중인 판에 있던 사람은 그 판의 id를 그대로 써야 적어 둔 점수가 남는다
  const people: Player[] = inOrder(saved, records, gameId).map(({ id, name }) => others.find((one) => one.name === name) ?? { id, name });
  for (const one of [...others, ...seats]) if (!has(people, one.name)) people.push(one);

  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [fixing, setFixing] = useState(false);
  const [target, setTarget] = useState<{ before: string; name: string } | null>(null);
  const t = ko.log;
  const now = () => new Date().toISOString();

  const sit = (player: Player) => {
    // 예전에 게임마다 이름을 따로 고쳤으면 이름은 달라도 id가 같은 사람이 있을 수 있다
    const taken = [...others, ...seats].some((one) => one.id === player.id && one.name !== player.name);
    onChange([...seats, taken ? { ...player, id: newId() } : player]);
  };
  const add = () => {
    const clean = name.trim();
    if (!clean) return;
    setName("");
    setAdding(true); // 여러 명을 이어서 적을 수 있게 칸을 열어 둔다
    const known = people.find((one) => one.name === clean);
    if (known) {
      if (!has(seats, clean)) sit(known);
      return;
    }
    const player = { id: newId(), name: clean };
    onChange([...seats, player]);
    void write((db) => db.put("people", { ...player, updatedAt: now() }));
  };

  const fixed = target?.name.trim() ?? "";
  const use = !target || !fixed || fixed === target.before ? "free" : nameInUse(fixed, target.before, people, [...records, ...sessions, { players: seats }]);
  /** 적던 이름을 저장한다. 비었거나 이미 있는 이름이면 원래대로 둔다. merge면 이미 있는 사람과 합친다. */
  const rename = (merge = false) => {
    setTarget(null);
    if (!target || !fixed || fixed === target.before || use === "together" || (use === "same" && !merge)) return;
    const { before } = target;
    const change = (from: string, to: string) => {
      setOthers((list) => renamed(list, from, to));
      if (has(seats, from)) onChange(renamed(seats, from, to));
      renameInDrafts(from, to);
    };
    change(before, fixed);
    let undo = async (_: Parameters<Parameters<typeof write>[0]>[0]) => {};
    void write(async (db) => { undo = await renamePerson(db, before, fixed, now()); }).then((done) => {
      if (done && merge) toast({ text: t.merged(before, fixed), action: { label: ko.common.undo, run: () => void write((db) => undo(db)) } });
    });
  };
  const remove = async (person: Player) => {
    const row = saved.find((one) => one.name === person.name);
    setTarget(null);
    setOthers(without(others, person.name));
    if (has(seats, person.name)) onChange(without(seats, person.name));
    if (people.length === 1) setFixing(false);
    if (row && (await write((db) => db.delete("people", row.name)))) {
      toast({ text: t.nameRemoved(row.name), action: { label: ko.common.undo, run: () => void write((db) => db.put("people", row)) } });
    }
  };

  return (
    <section className={`people${fixing ? " fixing" : ""}`}>
      <h2>{title}</h2>
      <div className="people-names">
        {people.map((one) => {
          if (!fixing) {
            const on = has(seats, one.name);
            return <Chip key={one.name} on={on} onClick={() => (on ? onChange(without(seats, one.name)) : sit(one))}>{one.name}</Chip>;
          }
          if (target?.before === one.name) {
            return (
              <form key={one.name} onSubmit={(event) => { event.preventDefault(); if (fixed && use === "free") rename(); }}>
                <input
                  className="field" value={target.name} maxLength={LONGEST_NAME} aria-label={t.nameOf(one.name)} autoFocus
                  onFocus={(event) => event.target.select()} onChange={(event) => setTarget({ before: one.name, name: event.target.value })}
                />
                <button className="chip" data-sound="save" disabled={!fixed || use !== "free"}>{ko.common.save}</button>
                {use !== "free" && <span className="people-taken" role="status">{use === "same" ? t.nameTaken : t.nameTogether}</span>}
                {use === "same" && <button type="button" className="plain strong" data-sound="save" onClick={() => rename(true)}>{t.merge}</button>}
              </form>
            );
          }
          return (
            <span key={one.name} className="person" role="group" aria-label={one.name}>
              <button type="button" className="chip" aria-label={t.fixName(one.name)} onClick={() => { rename(); setTarget({ before: one.name, name: one.name }); }}>{one.name}<Icon name="pen" size={24} /></button>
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
