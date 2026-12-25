import { useEffect, useRef, useState } from "react";
import { back, go } from "../app/nav";
import { applyNewVersion, useOffline } from "../app/offline";
import { useStore } from "../app/store";
import { BackupError, exportBackup, importBackup, parseBackup } from "../core/backup";
import { db, keepStorage, newId } from "../core/db";
import type { CustomGame } from "../core/library";
import { gameHash } from "../core/route";
import { ko } from "../ko";
import { Page } from "../ui/bits";
import { Icon } from "../ui/Icon";
import { RulebookPanel } from "../ui/RulebookPanel";

declare const __APP_VERSION__: string;

export function SettingsPage() {
  const { games, customGames, edits, photos, rulebooks, write, toast } = useStore();
  const { ready, waiting } = useOffline();
  const t = ko.settings;
  const file = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [persisted, setPersisted] = useState<boolean | null>(null);
  const [used, setUsed] = useState<number | null>(null);

  useEffect(() => {
    void keepStorage().then(setPersisted);
  }, []);
  // 규칙서를 넣거나 빼면 쓰는 공간이 크게 달라진다
  useEffect(() => {
    navigator.storage?.estimate?.().then((info) => setUsed(info.usage ?? null), () => {});
  }, [rulebooks]);

  const save = async () => {
    const at = new Date();
    const text = JSON.stringify(await exportBackup(await db(), at.toISOString()));
    const day = [at.getFullYear(), at.getMonth() + 1, at.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
    const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `룰마 기록 ${day}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  };
  const load = async (picked: File | undefined) => {
    if (!picked) return;
    try {
      const backup = parseBackup(await picked.text());
      await write(async (database) => {
        const { added, updated, kept } = await importBackup(database, backup);
        toast({ text: t.imported(added, updated, kept) });
      });
    } catch (error) {
      toast({ text: error instanceof BackupError ? error.message : ko.error.save });
    }
  };
  const clean = name.trim();
  const duplicate = games.some((game) => game.name.replaceAll(" ", "") === clean.replaceAll(" ", ""));
  const add = async () => {
    const at = new Date().toISOString();
    const id = `my-${newId()}`;
    if (await write((database) => database.put("customGames", { id, name: clean, createdAt: at, updatedAt: at }))) {
      setName("");
      go(gameHash(id));
    }
  };
  const remove = async (custom: CustomGame) => {
    if (await write((database) => database.delete("customGames", custom.id))) {
      toast({ text: t.removed, action: { label: ko.common.undo, run: () => void write((database) => database.put("customGames", custom)) } });
    }
  };
  // 게임 정보는 이제 앱에서 고치지 않는다. 전에 고쳐 둔 값은 그대로 두고, 원하면 한 번에 되돌린다.
  const changed = new Set([...edits.map((edit) => edit.gameId), ...photos.keys()]).size;
  const reset = async () => {
    const [oldEdits, oldPhotos] = await db().then((database) => Promise.all([database.getAll("edits"), database.getAll("photos")]));
    const undo = () => write((database) => Promise.all([...oldEdits.map((edit) => database.put("edits", edit)), ...oldPhotos.map((photo) => database.put("photos", photo))]));
    if (await write((database) => Promise.all([database.clear("edits"), database.clear("photos")]))) toast({ text: t.changedDone, action: { label: ko.common.undo, run: () => void undo() } });
  };

  return (
    <Page title={t.title} onBack={() => back("#/")}>
      <div className="settings">
        <section className="panel">
          <h2>{t.backup}</h2>
          <p>{t.backupBody}</p>
          <div className="row">
            <button className="button primary" onClick={() => void save()}>{t.export}</button>
            <button className="button" onClick={() => file.current?.click()}>{t.import}</button>
            <input
              ref={file} type="file" accept=".json,application/json" hidden aria-label={t.import}
              onChange={(event) => { const picked = event.target.files?.[0]; event.target.value = ""; void load(picked); }}
            />
          </div>
        </section>
        <RulebookPanel />
        <section className="panel">
          <h2>{t.addGame}</h2>
          <p>{t.addGameBody}</p>
          <form className="row" onSubmit={(event) => { event.preventDefault(); if (clean && !duplicate) void add(); }}>
            <input className="field" value={name} maxLength={30} placeholder={t.gameName} aria-label={t.gameName} onChange={(event) => setName(event.target.value)} />
            <button className="button" disabled={!clean || duplicate}>{t.add}</button>
          </form>
          {clean && duplicate && <p className="hint">{t.duplicate}</p>}
          {customGames.length > 0 && (
            <div className="names">
              {customGames.map((custom) => <button key={custom.id} className="chip with-icon" aria-label={t.remove(custom.name)} onClick={() => void remove(custom)}>{custom.name}<Icon name="x" size={22} /></button>)}
            </div>
          )}
        </section>
        {changed > 0 && (
          <section className="panel">
            <h2>{t.changed}</h2>
            <p>{t.changedBody(changed)}</p>
            <div className="row"><button className="button" onClick={() => void reset()}>{t.changedReset}</button></div>
          </section>
        )}
        <section className="panel">
          <h2>{t.storage}</h2>
          <ul className="status">
            <li className={ready ? "good" : ""}>{ready ? t.offline : t.notOffline}</li>
            {persisted !== null && <li className={persisted ? "good" : ""}>{persisted ? t.persisted : t.notPersisted}</li>}
            {used !== null && <li>{t.used(used > 1e9 ? `${(used / 1e9).toFixed(1)}GB` : `${Math.max(0.1, used / 1e6).toFixed(1)}MB`)}</li>}
            <li>{t.version(__APP_VERSION__)}</li>
          </ul>
          {waiting && <div className="row"><b>{t.update}</b><button className="button primary" onClick={applyNewVersion}>{t.updateNow}</button></div>}
        </section>
        <section className="panel">
          <h2>{t.credits}</h2>
          <p>{t.creditsBody}</p>
        </section>
      </div>
    </Page>
  );
}
