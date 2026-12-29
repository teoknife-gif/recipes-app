// Service worker for ΣΥΝΤΑΓΕΣ — enables real Web Push notifications.
// This file must be uploaded to GitHub next to index.html (repo root), NOT
// inside a subfolder — a service worker can only control pages at or below
// the URL path it's served from, so it needs to sit at the same level as
// index.html to cover the whole app.

self.addEventListener('install', function (event) {
  self.skipWaiting();
  event.waitUntil(fetch('./', { cache: 'no-store' }).then(keepPage).catch(function () {}));
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

// A push message arrived from the send-push Edge Function.
self.addEventListener('push', function (event) {
  var data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) {}
  var title = data.title || 'Νέο μήνυμα';
  var options = {
    body: data.body || '',
    tag: data.tag || undefined,
    icon: 'icon-192.png',
    badge: 'badge.png',
    data: { url: data.url || './' },
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

// Tapping the notification should jump straight to the specific
// conversation it was about, not just open the app root. If a tab is
// already open we focus it and tell the page (via postMessage) which
// conversation to open — the app is a single-page app, so navigating the
// tab's actual URL would force a full reload instead of just switching
// screens. If nothing is open, a fresh tab is opened at that URL, and
// the app reads the ?open=... query string itself on boot.
self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var url = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (clientList) {
      for (var i = 0; i < clientList.length; i++) {
        var client = clientList[i];
        if ('focus' in client) {
          client.postMessage({ type: 'navigate', url: url });
          return client.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(url);
    })
  );
});

/* ---- without internet: the app itself, and the pictures already seen, are kept on the phone.
   The recipes are kept by the page, not here. ---- */
var APP = 'app-v1', IMG = 'img-v1', HOME = new URL('./', self.location).href;
/* keep the page and exactly the scripts it asks for; older versions of them are dropped */
function keepPage(res) {
  var copy = res.clone();
  return copy.text().then(function (html) {
    if (html.indexOf('name="app-version"') < 0) return;
    var want = [], re = /(?:src|href)="([^"#]+\.(?:js|png|webmanifest)(?:\?v=[^"]*)?)"/g, m;
    while ((m = re.exec(html))) want.push(new URL(m[1], HOME).href);
    return caches.open(APP).then(function (c) {
      return Promise.all(want.map(function (u) {
        return c.match(u).then(function (hit) { return hit || fetch(u).then(function (r) { if (r.ok) return c.put(u, r); }); });
      })).then(function () {
        return c.put(HOME, new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } }));
      }).then(function () { return c.keys(); }).then(function (keys) {
        return Promise.all(keys.map(function (k) { if (k.url.indexOf(HOME) === 0 && k.url !== HOME && /\?v=/.test(k.url) && want.indexOf(k.url) < 0) return c.delete(k); }));
      });
    });
  }).catch(function () {});
}
function firstCache(name, req, get) {
  return caches.open(name).then(function (c) {
    return c.match(req.url).then(function (hit) {
      return hit || get().then(function (r) {
        if (r.ok) { var k = r.clone(); c.put(req.url, k).then(function () { return name === IMG ? trim(c) : 0; }).catch(function () {}); }
        return r;
      });
    });
  });
}
function trim(c) { return c.keys().then(function (k) { return k.length > 500 ? Promise.all(k.slice(0, k.length - 450).map(function (x) { return c.delete(x); })) : 0; }); }

self.addEventListener('fetch', function (event) {
  var r = event.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (r.mode === 'navigate') {
    if (u.origin !== self.location.origin || (u.pathname !== new URL(HOME).pathname && !/index\.html$/.test(u.pathname))) return;
    event.respondWith(new Promise(function (yes, no) {
      var done = false, back = function (e) { caches.open(APP).then(function (c) { return c.match(HOME); }).then(function (hit) { if (done) return; if (hit) { done = true; yes(hit); } else if (e) { done = true; no(e); } }); };
      var wait = setTimeout(back, 5000);
      fetch(r).then(function (res) {
        clearTimeout(wait);
        if (res.ok) event.waitUntil(keepPage(res));
        if (!done) { done = true; yes(res); }
      }, function (e) { clearTimeout(wait); back(e); });
    }));
    return;
  }
  if (r.cache === 'no-store') return;
  if (u.origin === self.location.origin && u.href.indexOf(HOME) === 0 && /\.(?:js|png)$/.test(u.pathname) && !/sw\.js$/.test(u.pathname) && /\?v=/.test(u.search)) { event.respondWith(firstCache(APP, r, function () { return fetch(r); })); return; }
  if (u.hostname === 'cdn.jsdelivr.net' && /\.js$/.test(u.pathname)) { event.respondWith(firstCache(APP, r, function () { return fetch(u.href); })); return; }
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') { event.respondWith(firstCache(APP, r, function () { return fetch(u.href); })); return; }
  if (r.destination === 'image' && (/(^|\.)wikimedia\.org$/.test(u.hostname) || /\/storage\/v1\/object\/public\/recipe-photos\//.test(u.pathname))) {
    event.respondWith(firstCache(IMG, r, function () { return fetch(u.href, { credentials: 'omit' }).then(function (x) { return x; }, function () { return fetch(r); }); }));
  }
});
