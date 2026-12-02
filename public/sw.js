// app dos músicos funcionando sem internet: páginas pela rede (cache de reserva), bibliotecas e fontes pelo cache
const C = "folha-v1";
const FIXOS = ["www.gstatic.com", "fonts.googleapis.com", "fonts.gstatic.com"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(["/tocar.html", "/tom.js", "/icon-192.png"]))) });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
const rede = r => fetch(r).then(res => { if (res.ok || res.type == "opaque") { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)) } return res });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method != "GET" || u.pathname.startsWith("/__/")) return;   // login do Firebase nunca passa pelo cache
  if (FIXOS.includes(u.host)) e.respondWith(caches.match(r).then(h => h || rede(r)));
  else if (u.origin == location.origin) e.respondWith(rede(r).catch(() => caches.match(r, { ignoreSearch: true })));
});
