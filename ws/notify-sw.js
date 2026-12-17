// 이 저장소의 앱은 Sabathia(/decide/ws)로 옮겼다. 예전에 설치된 서비스 워커는 캐시를 지우고 스스로 물러난다
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: "window" })) c.navigate(c.url);
})()));
