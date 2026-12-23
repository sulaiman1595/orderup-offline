const title=document.querySelector('#loading-title'),detail=document.querySelector('#loading-detail');
const meter=document.querySelector('#loading-meter');
function message(heading,text){
 title.textContent=heading;detail.textContent=text;meter.hidden=true;
}
async function launch(){
 if(!isSecureContext||!navigator.serviceWorker||!window.caches){
  message('Open in Safari','Open the HTTPS link directly in Safari with website storage enabled.');return;
 }
 const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 if(ios&&!navigator.standalone&&!matchMedia('(display-mode: standalone)').matches&&!location.search.includes('browser=1')){
  message('Add to Home Screen','In Safari, tap Share → Add to Home Screen. Enable Open as Web App if shown. Open the new icon and stay online until Offline ready appears.');
  const button=document.createElement('button');button.textContent='Use Safari instead';
  button.onclick=()=>location.replace('./index.html?browser=1');detail.after(button);return;
 }
 title.textContent='Preparing offline play…';
 detail.textContent='Stay online for the first launch. About 187 MB will be saved.';
 if(!navigator.serviceWorker.controller){
  const registration=await navigator.serviceWorker.register('./sw.js',{scope:'./'});
    if(!registration.active){
   await new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error('Installation timed out')),120000);
    const worker=registration.installing;
    worker?.addEventListener('statechange',()=>{
     if(worker.state==='redundant'){clearTimeout(timer);reject(Error('Installation failed'))}
    });
    navigator.serviceWorker.ready.then(()=>{clearTimeout(timer);resolve()});
   });
  }
  if(!navigator.serviceWorker.controller)await new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>reject(Error('No active offline worker')),20000);
   navigator.serviceWorker.addEventListener('controllerchange',()=>{clearTimeout(timer);resolve()},{once:true});
   if(navigator.serviceWorker.controller){clearTimeout(timer);resolve()}
  });
 }
 const badge=document.createElement('button');
 badge.id='offline-status';
 badge.style.cssText='position:fixed;z-index:9999;left:max(12px,env(safe-area-inset-left));bottom:max(12px,env(safe-area-inset-bottom));max-width:90vw;font-size:14px;padding:10px 16px;background:#173b31;color:white;box-shadow:0 3px 14px #0004';
 badge.onclick=()=>{navigator.storage?.persist?.().catch(()=>{});badge.remove()};
 window.addEventListener('orderup-verified',async e=>{
  const ok=e.detail&&!!navigator.serviceWorker.controller;
  badge.textContent=ok?'✓ Offline ready · Tap to dismiss':'Storage unavailable · Free space and reload';
  badge.dataset.ready=String(ok);document.body.append(badge);
  if(ok){
   navigator.storage?.persist?.().catch(()=>{});
   if(e.detail.cached) setTimeout(()=>badge.remove(),4000);
  }
 },{once:true});
 await import('./app.js');
}
launch().catch(error=>{
 console.error(error);
 message('Offline setup interrupted','Check your connection and free storage, then reload. Your existing saves are kept.');
});

