// 로로랜드 룰마 서비스 워커. 빌드할 때 scripts/offline.ts가 버전과 파일 목록을 채운다.
// - 처음 열 때 앱 파일을 전부 기기에 저장하고, 그다음부터는 기기 것을 먼저 쓴다.
// - 새 버전은 뒤에서 받아 두고, 언제 바꿀지는 화면(src/app/offline.ts)이 정한다. 점수를 적는 중에는 바꾸지 않는다.
// - 0.3.0까지의 화면은 스스로 바꿀 줄 모른다. 그 화면이 저장한 것(OLD)이 있으면 받자마자 자리를 넘겨받아,
//   다음 새로고침에 새 화면이 나오게 한다. 열려 있는 옛 화면이 쓰던 파일은 새 화면을 내줄 때 지운다.
const PREFIX = "rulma2-";
const OLD = "rulma-";
const CACHE = PREFIX + "__VERSION__";
const FILES = __FILES__;

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll(FILES.map((file) => new Request(file, { cache: "reload" })));
      if ((await caches.keys()).some((key) => key.startsWith(OLD))) await self.skipWaiting();
    })(),
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "use-new-version") self.skipWaiting();
});

const drop = async (unwanted) => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(unwanted).map((key) => caches.delete(key)));
};

self.addEventListener("activate", (event) => {
  event.waitUntil(drop((key) => key.startsWith(PREFIX) && key !== CACHE).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  // 재료 목록(credits.txt)은 주소로 바로 열어도 앱이 아니라 그 파일이 나온다
  const opening = request.mode === "navigate" && !request.url.endsWith(".txt");
  if (opening) event.waitUntil(drop((key) => key.startsWith(OLD)));
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(opening ? "./" : request, { ignoreSearch: true });
      return hit || (await caches.match(request, { ignoreSearch: true })) || fetch(request);
    })(),
  );
});
