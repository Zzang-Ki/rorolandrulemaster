import { useEffect, useRef, useState } from "react";
import { back, go } from "../app/nav";
import { useShelf, useShelfActions } from "../app/shelf";
import { applyNewVersion, checkNewVersion, useOffline } from "../app/offline";
import { setSoundOn, useSoundOn } from "../app/sound";
import { useStore } from "../app/store";
import type { Found } from "../app/switching";
import { BackupError, exportBackup, importBackup, parseBackup } from "../core/backup";
import { db, keepStorage, newId } from "../core/db";
import type { CustomGame } from "../core/library";
import { gameHash } from "../core/route";
import { removeRulebooks } from "../core/rulebooks";
import { ko } from "../ko";
import { Page, SettingRow, Sheet, Switch } from "../ui/bits";
import { Icon } from "../ui/Icon";
import { RulebookPanel } from "../ui/RulebookPanel";

declare const __APP_VERSION__: string;

export function SettingsPage() {
  const { games, customGames, edits, photos, rulebooks, write, toast } = useStore();
  const shelf = useShelf();
  const { sync, leave } = useShelfActions();
  /** 이 기기에 직접 넣은 것. 보관함에 있는 것은 뺀다 */
  const added = rulebooks.filter((book) => !book.shelf);
  const { ready, waiting } = useOffline();
  const sound = useSoundOn();
  const t = ko.settings;
  const file = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [persisted, setPersisted] = useState<boolean | null>(null);
  const [looked, setLooked] = useState<Found | "idle" | "checking">("idle");
  const [asking, setAsking] = useState(false);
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

  const look = async () => {
    setLooked("checking");
    setLooked(await checkNewVersion());
  };
  const versionBody = waiting ? t.update : { idle: t.versionBody, checking: t.checking, new: t.update, latest: t.latest, failed: t.checkFailed }[looked];
  const cut = async () => {
    const undo = await leave();
    if (undo) toast({ text: ko.shelf.left, action: { label: ko.common.undo, run: undo } });
  };
  const clearBooks = async () => {
    setAsking(false);
    if (await write((database) => removeRulebooks(database, added.map((book) => book.id)))) {
      toast({ text: ko.rulebook.cleared });
      void sync(); // 같은 이름으로 보관함에 있던 것이 다시 나온다
    }
  };

  return (
    <Page title={t.title} onBack={() => back("#/")}>
      <div className="settings">
        <div className="settings-column">
          {/* 켜고 끄는 설정은 이 칸에 SettingRow로 한 줄씩 넣는다 */}
          <section className="panel">
            <h2>{t.app}</h2>
            <SettingRow title={t.version(__APP_VERSION__)} body={versionBody} status>
              {waiting
                ? <button className="button primary" onClick={applyNewVersion}>{t.updateNow}</button>
                : <button className="button" disabled={looked === "checking"} onClick={() => void look()}>{t.check}</button>}
            </SettingRow>
            <SettingRow title={t.sound} body={t.soundBody}>
              <Switch label={t.sound} on={sound} onChange={setSoundOn} />
            </SettingRow>
          </section>
          <section className="panel">
            <h2>{t.backup}</h2>
            <SettingRow title={t.export} body={t.exportBody}>
              <button className="button" onClick={() => void save()}>{t.exportButton}</button>
            </SettingRow>
            <SettingRow title={t.import} body={t.importBody}>
              <button className="button" onClick={() => file.current?.click()}>{t.importButton}</button>
              <input
                ref={file} type="file" accept=".json,application/json" hidden aria-label={t.import}
                onChange={(event) => { const picked = event.target.files?.[0]; event.target.value = ""; void load(picked); }}
              />
            </SettingRow>
          </section>
        </div>
        <div className="settings-column">
          <RulebookPanel main={!waiting && !shelf && rulebooks.length === 0} />
          <section className="panel">
            <h2>{t.addGame}</h2>
            <p>{t.addGameBody}</p>
            <form className="row" onSubmit={(event) => { event.preventDefault(); if (clean && !duplicate) void add(); }}>
              <input className="field" value={name} maxLength={30} placeholder={t.gameName} aria-label={t.gameName} onChange={(event) => setName(event.target.value)} />
              <button className="button" disabled={!clean || duplicate}>{t.add}</button>
            </form>
            {clean && duplicate && <p>{t.duplicate}</p>}
            {customGames.length > 0 && (
              <div className="names">
                {customGames.map((custom) => <button key={custom.id} className="chip with-icon" data-sound="erase" aria-label={t.remove(custom.name)} onClick={() => void remove(custom)}>{custom.name}<Icon name="x" size={22} /></button>)}
              </div>
            )}
          </section>
        </div>
        <section className="panel device">
          <h2>{t.device}</h2>
          <dl>
            <div><dt>{t.offline}</dt><dd className={ready ? "good" : ""}>{ready && <Icon name="check" size={26} />}{ready ? t.offlineOn : t.offlineOff}</dd></div>
            {persisted !== null && <div><dt>{t.persisted}</dt><dd className={persisted ? "good" : ""}>{persisted && <Icon name="check" size={26} />}{persisted ? t.persistedOn : t.persistedOff}</dd></div>}
            {used !== null && <div><dt>{t.used}</dt><dd>{used > 1e9 ? `${(used / 1e9).toFixed(1)}GB` : `${Math.max(0.1, used / 1e6).toFixed(1)}MB`}</dd></div>}
          </dl>
        </section>
        {(changed > 0 || added.length > 0 || shelf) && (
          <section className="panel erase">
            <h2>{t.erase}</h2>
            {shelf && (
              <SettingRow title={ko.shelf.leave} body={ko.shelf.leaveBody}>
                <button className="button danger" onClick={() => void cut()}>{ko.shelf.leaveButton}</button>
              </SettingRow>
            )}
            {added.length > 0 && (
              <SettingRow title={ko.rulebook.clear} body={ko.rulebook.clearBody}>
                <button className="button danger" data-sound="erase" onClick={() => setAsking(true)}>{ko.rulebook.clearButton}</button>
              </SettingRow>
            )}
            {changed > 0 && (
              <SettingRow title={t.changed} body={t.changedBody(changed)}>
                <button className="button danger" data-sound="erase" onClick={() => void reset()}>{t.changedReset}</button>
              </SettingRow>
            )}
          </section>
        )}
      </div>
      {asking && (
        <Sheet title={ko.rulebook.clearAsk} onClose={() => setAsking(false)}>
          <p>{ko.rulebook.clearAskBody(added.length)}</p>
          <div className="sheet-foot">
            <button className="button" onClick={() => setAsking(false)}>{ko.rulebook.clearNo}</button>
            <button className="button danger" data-sound="erase" onClick={() => void clearBooks()}>{ko.rulebook.clearSure}</button>
          </div>
        </Sheet>
      )}
    </Page>
  );
}
