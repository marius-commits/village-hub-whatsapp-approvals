const CACHE='vh-tablet-v3-2';
self.addEventListener('install', e=>{
  e.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll([
      './','index.html',
      'assets/fonts/Fraunces-Variable.woff2','assets/fonts/Inter-Variable.woff2',
      'assets/img/logo.png','assets/img/logo-white.png','assets/img/google-g.svg',
      'assets/img/reception.jpg','assets/img/desks.jpg','assets/img/boardroom.jpg',
      'assets/img/office-lawn.jpg','assets/img/stay-room.jpg','assets/img/foundry-exterior.jpg',
      'assets/img/kitchen.jpg','assets/img/foundry-hall.jpg','assets/img/office-6.jpg',
      'assets/img/lawn.jpg','assets/img/stay-suite.jpg','assets/img/office-2.jpg',
      'assets/qr/review.png','assets/qr/boardroom.png','assets/qr/desks.png','assets/qr/offices.png',
      'assets/qr/stay.png','assets/qr/maps.png','assets/qr/members.png'
    ].map(u=>new Request(u,{cache:'reload'}))).catch(()=>{});
    self.skipWaiting();
  })());
});
self.addEventListener('activate', e=>{ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e=>{
  if(e.request.method!=='GET') return;
  e.respondWith((async()=>{
    const cached=await caches.match(e.request);
    if(cached) return cached;
    try{
      const res=await fetch(e.request);
      const cache=await caches.open(CACHE);
      cache.put(e.request, res.clone());
      return res;
    }catch(err){
      if(e.request.mode==='navigate') return caches.match('index.html');
      throw err;
    }
  })());
});
