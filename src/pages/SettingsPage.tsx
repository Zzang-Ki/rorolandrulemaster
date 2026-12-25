import { useEffect, useRef, useState } from "react";
import { back, go } from "../app/nav";
import { applyNewVersion, useOffline } from "../app/offline";
import { useStore } from "../app/store";
import { BackupError, exportBackup, importBackup, parseBackup } from "../core/backup";
import { db, keepStorage, newId } from "../core/db";
import { gameHash } from "../core/route";
import { ko } from "../ko";
import { Page } from "../ui/bits";

declare const __APP_VERSION__: string;

export function SettingsPage() {
  const { games, write, toast } = useStore();
  const { ready, waiting } = useOffline();
  const t = ko.settings;
  const file = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [persisted, setPersisted] = useState<boolean | null>(null);
  const [used, setUsed] = useState<number | null>(null);

  useEffect(() => {
    void keepStorage().then(setPersisted);
    navigator.storage?.estimate?.().then((info) => setUsed(info.usage ?? null), () => {});
  }, []);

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
        <section className="panel">
          <h2>{t.addGame}</h2>
          <p>{t.addGameBody}</p>
          <form className="row" onSubmit={(event) => { event.preventDefault(); if (clean && !duplicate) void add(); }}>
            <input className="field" value={name} maxLength={30} placeholder={t.gameName} aria-label={t.gameName} onChange={(event) => setName(event.target.value)} />
            <button className="button" disabled={!clean || duplicate}>{t.add}</button>
          </form>
          {clean && duplicate && <p className="hint">{t.duplicate}</p>}
        </section>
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
