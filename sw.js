/* Keeps the site and ward map usable offline. Change the version after every edit so visitors get the update. */
var V='tokha-11', CORE=['./','index.html','aayush.html','tokha.html','style.css','tokha.js','tokha-data.js','map-data.js','manifest.webmanifest','site.js','images/rsp-logo.webp','images/rsp-plate.webp','images/rsp-bell.webp','images/rsp-clap.webp','images/icon-192.png','images/sp10.webp',
 'fonts/anek-latin-400.woff2','fonts/anek-latin-600.woff2','fonts/anek-latin-800-wide.woff2','fonts/anek-devanagari-400.woff2','fonts/anek-devanagari-600.woff2','fonts/anek-devanagari-800-wide.woff2'];
/* Cloudflare redirects page.html to page; browsers refuse a saved redirected copy, so hand back a plain one */
function clean(r){return r&&r.redirected?r.blob().then(function(b){return new Response(b,{status:r.status,headers:r.headers})}):r}
function saved(q){return caches.match(q,{ignoreSearch:true}).then(function(r){return r||caches.match(new URL(q.url).pathname+'.html')}).then(function(r){return r||Response.error()})}
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('tokha-')===0&&n!==V}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(function(r){if(r.ok){var c=r.clone();caches.open(V).then(function(s){s.put(e.request,c)})}return r}).catch(function(){return saved(e.request).then(clean)}));
});
