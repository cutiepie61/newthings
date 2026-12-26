const NAME = 'cotton-kingdom-00c6c5ccb0b5';
const FILES = ["./","css/fonts.css","css/site.css","data/body.js","data/brain.js","data/debate.js","data/economics.js","data/gym.js","data/health.js","data/history.js","data/ipa.js","data/law.js","data/medicine.js","data/mind.js","data/money.js","data/parties.js","data/politics.js","data/small.js","data/thinking.js","fonts/baloo-2-latin-ext-wght-normal.woff2","fonts/baloo-2-latin-wght-normal.woff2","fonts/baloo-2-vietnamese-wght-normal.woff2","fonts/nunito-latin-ext-wght-normal.woff2","fonts/nunito-latin-wght-normal.woff2","fonts/nunito-vietnamese-wght-normal.woff2","icons/apple-180.png","icons/icon-192.png","icons/icon-512.png","index.html","js/app.js","js/arena.js","js/art.js","js/gym.js","js/isle.js","js/offline.js","js/park.js","js/sound.js","js/three.min.js","js/toys.js","licenses/cmudict.txt","manifest.webmanifest"];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('cotton-kingdom-') && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(NAME).then(async c => await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' && await c.match('./')) || fetch(e.request)));
});
