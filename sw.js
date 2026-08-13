// 최소한의 서비스워커 - PWA "설치 가능" 조건을 만족시키기 위한 용도.
// 별도의 오프라인 캐싱 없이 그냥 네트워크로 통과시킵니다.
self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    event.respondWith(fetch(event.request));
});
