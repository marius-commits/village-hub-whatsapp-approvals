const CACHE='vh-tablet-v5-4';
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){
  e.waitUntil((async function(){
    var keys=await caches.keys();
    await Promise.all(keys.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}));
    await self.clients.claim();
    var clients=await self.clients.matchAll({type:'window'});
    clients.forEach(function(c){c.postMessage({type:'V5_LIVE_RELOAD'})});
  })());
});
self.addEventListener('fetch',function(e){
  e.respondWith(
    fetch(e.request).then(function(res){return res}).catch(function(){return caches.match(e.request)})
  );
});
