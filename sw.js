const VERSION="4b10ee4c24e802e41ead", FILES=["app.js","app.webmanifest","apple-touch-icon.png","art/inspector.png","art/logo.png","build.json","dialogs.css","dialogs.js","downloads.js","emulator-build.json","fullscreen.js","game/manifest.json","game/ui.json","index.html","loading.css","loop.js","mouse.js","offline-start.js","runtime/audio.js","runtime/elf.js","runtime/etc1.js","runtime/fullscreen.js","runtime/graphics.js","runtime/graphics_batch.js","runtime/jni.js","runtime/libc.js","runtime/memory.js","runtime/optimizations.js","runtime/persistence.js","runtime/runtime.js","runtime/threads.js","runtime/tutorial.js","runtime/zip.js","store.js","tutorial.js","unicorn.js"];
/* The packager injects VERSION and FILES. Game archives use the existing
   verified content-addressed cache, independent from this shell. */
const prefix='orderup-shell-'+self.registration.scope+'-';
const name=prefix+VERSION;
const root=new URL(self.registration.scope);
const shell=new Set(FILES.map(path=>new URL(path,root).pathname));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(name);
 await cache.addAll(FILES.map(path=>new Request(new URL(path,root),{cache:'reload'})));
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim();
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key);
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==root.origin)return;
 if(url.pathname===root.pathname)url.pathname+='index.html';
 if(!shell.has(url.pathname))return;
 url.search='';
 event.respondWith((async()=>{
  const cache=await caches.open(name);
  const hit=await cache.match(url.href);
  if(hit)return hit;
  const response=await fetch(url.href);
  if(response.ok)await cache.put(url.href,response.clone());
  return response;
 })());
});
