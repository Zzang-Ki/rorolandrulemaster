// 로로랜드 룰마 서비스 워커. 빌드할 때 scripts/offline.ts가 버전과 파일 목록을 채운다.
// - 처음 열 때 앱 파일을 전부 기기에 저장하고, 그다음부터는 기기 것을 먼저 쓴다.
// - 새 버전은 뒤에서 받아 두기만 한다. 사람이 "새 버전으로 바꾸기"를 누르거나 앱을 다시 켜면 바뀐다.
//   (게임 중에 화면이 갑자기 바뀌지 않게)
const CACHE = "rulma-__VERSION__";
const FILES = __FILES__;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: "reload" })))),
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "use-new-version") self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith("rulma-") && key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  const key = request.mode === "navigate" ? "./" : request;
  event.respondWith(caches.open(CACHE).then((cache) => cache.match(key, { ignoreSearch: true })).then((hit) => hit || fetch(request)));
});
