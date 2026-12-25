import { useStore } from "../app/store";
import type { Game } from "../core/library";
import { ko } from "../ko";
import { Empty, Page } from "../ui/bits";
import { Plays } from "../ui/Plays";

/** 한 게임의 모든 기록. 최근 것이 위에 온다. */
export function RecordsPage({ game, onBack }: { game: Game; onBack: () => void }) {
  const mine = useStore().records.filter((record) => record.gameId === game.id);
  return (
    <Page gameId={game.id} title={game.name} sub={ko.records.title} onBack={onBack}>
      {mine.length ? <Plays records={mine} /> : <Empty art="norec" width={300} title={ko.game.noRecords} body={ko.game.noRecordsBody} />}
    </Page>
  );
}
