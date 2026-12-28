// Decrypts the *.enc files on the fly once gate.html has stored the key.
const TYPES = {
  html: 'text/html; charset=utf-8',
  js: 'text/javascript',
  css: 'text/css',
  json: 'application/json',
  svg: 'image/svg+xml',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  woff2: 'font/woff2',
  mp4: 'video/mp4',
};

const open = async (request) => {
  const stored = await (await caches.open('se220-gate')).match('/se220/key');
  if (!stored) return fetch(request);
  // Every page is the same single-page app, so any navigation gets index.html
  const path = request.mode === 'navigate' ? '/se220/index.html' : new URL(request.url).pathname;
  const response = await fetch(`${path}.enc`);
  if (!response.ok) return fetch(request); // public file such as the favicon
  try {
    const data = await response.arrayBuffer();
    const key = await crypto.subtle.importKey('raw', await stored.arrayBuffer(), 'AES-GCM', false, ['decrypt']);
    const body = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(0, 12) }, key, data.slice(12));
    return new Response(body, { headers: { 'content-type': TYPES[path.split('.').pop()] ?? 'application/octet-stream' } });
  } catch {
    return fetch(request); // the password changed: this shows the gate again
  }
};

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith('/se220/')) return;
  event.respondWith(open(event.request));
});
