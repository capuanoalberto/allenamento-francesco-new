/* Prima la rete, così gli aggiornamenti arrivano subito; senza rete usa la copia salvata. */
var CACHE='allenamento-v1';
self.addEventListener('install',function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png'])}));
});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  var u=new URL(e.request.url),own=u.href.indexOf(self.registration.scope)===0;
  if(!own&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
  var net=fetch(e.request).then(function(r){
    if(r.ok||r.type==='opaque'){var k=r.clone();e.waitUntil(caches.open(CACHE).then(function(c){return c.put(e.request,k)}))}
    return r;
  });
  if(own)e.respondWith(net.catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(m){return m||caches.match('./')})}));
  else e.respondWith(caches.match(e.request).then(function(m){if(m){net.catch(function(){});return m}return net}));
});
