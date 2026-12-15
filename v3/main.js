// The static pages include the finished art, results and links.
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const distribution=document.getElementById('distribution');
 if(distribution){
   const original=document.title;
   const title=()=>{document.title=location.hash==='#distribution'?
     'Live AI distribution | '+distribution.querySelector('h2').textContent+' | Logan Pack':original};
   title();addEventListener('hashchange',title)
 }
 const watch=document.querySelector('.watch'),dialog=document.querySelector('dialog');
 // Keep the direct MP4 link for browsers without dialogs or timed text.
 if(watch&&dialog?.showModal&&dialog.querySelector('track')?.track&&dialog.querySelector('video')?.textTracks){
   const video=dialog.querySelector('video'),track=video.querySelector('track'),fallback=dialog.querySelector('.alternate');
   const vertical=watch.hasAttribute('data-spot');
   const close=async()=>{
     if(document.fullscreenElement)await document.exitFullscreen();
     dialog.close()
   };
   let portrait,pending=null;
   const view=dialog.querySelector('.viewer'),band=view.querySelector('.subtitles');
   const controls=view.querySelector('.transport'),seek=controls.querySelector('.seek');
   const enhanced=seek.type==='range'&&typeof video.play==='function'&&window.CSS?.supports?.('selector(:has(*))');
   const pause=controls.querySelector('.pause'),sound=controls.querySelector('.sound');
   const clock=controls.querySelector('.clock'),cc=controls.querySelector('.cc'),expand=controls.querySelector('.expand');
   function showCue(){
     const t=track.track,list=t.activeCues;
     cc.setAttribute('aria-pressed',String(t.mode==='showing'));
     band.textContent=(enhanced||portrait)&&t.mode==='showing'&&!pending&&list?.length?list[list.length-1].text:''
   }
   const captions=mode=>{track.track.mode=mode;showCue()};
   track.track.addEventListener('cuechange',showCue);
   video.textTracks.addEventListener('change',showCue);
   video.addEventListener('seeked',showCue);
   const play=()=>video.play().catch(()=>{if(video.error&&dialog.open)fallback.hidden=false});
   // Use the real media clock and track, with the native player as the
   // fallback. The entire height of the range accepts a tap or a drag.
   function stamp(t){return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')}
   function updateClock(){
     if(pending||!Number.isFinite(video.duration))return;
     const at=video.currentTime,elapsed=stamp(at),end=stamp(video.duration);
     seek.max=video.duration;
     seek.value=at;
     seek.style.setProperty('--played',100*at/video.duration+'%');
     seek.setAttribute('aria-valuetext',elapsed+' of '+end);
     clock.textContent=elapsed+' / '+end
   }
   function button(el,on,a,b){
     el.classList.toggle('on',on);
     el.setAttribute('aria-label',on?b:a)
   }
   function sync(){
     button(pause,!video.paused,'Play','Pause');
     if(sound)button(sound,!video.muted,'Unmute','Mute');
     button(expand,!!document.fullscreenElement,'Enter full screen','Exit full screen');
     updateClock()
   }
   const toggle=()=>video.paused?play():video.pause();
   if(enhanced){
     view.classList.add('managed');
     controls.hidden=false;
     pause.onclick=toggle;
     video.onclick=()=>{if(!video.controls)toggle()};
     if(sound)sound.onclick=()=>{video.muted=!video.muted};
     cc.onclick=()=>captions(track.track.mode==='showing'?'disabled':'showing');
     const nativeFull=()=>video.webkitEnterFullscreen?.();
     if(!(document.fullscreenEnabled&&view.requestFullscreen)&&!video.webkitEnterFullscreen)expand.hidden=true;
     expand.onclick=()=>document.fullscreenElement?document.exitFullscreen():
       document.fullscreenEnabled&&view.requestFullscreen?view.requestFullscreen().catch(nativeFull):nativeFull();
     document.addEventListener('fullscreenchange',sync);
     seek.oninput=()=>{
       if(!Number.isFinite(video.duration)||pending)return;
       video.currentTime=seek.valueAsNumber;updateClock()
     };
     seek.onkeydown=e=>{
       if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key)){
         e.preventDefault();seek.valueAsNumber+=['ArrowRight','ArrowUp'].includes(e.key)?1:-1;seek.oninput()
       }
     };
     view.addEventListener('keydown',e=>{
       if(e.code==='Space'&&!e.target.closest('a,button')){e.preventDefault();toggle()}
     });
     for(const key of ['timeupdate','seeked','durationchange'])video.addEventListener(key,updateClock);
     for(const key of ['play','pause','volumechange','ended'])video.addEventListener(key,sync)
   }
   function selectCut(tall){
     portrait=tall;showCue();
     dialog.classList.toggle('tall',tall);
     fallback.hidden=true;
     fallback.href=video.src=tall?watch.dataset.portrait:watch.href
   }
   // Never interrupt a user seek. A seeked event rechecks the latest viewport,
   // including a second turn while the next file is loading.
   function followViewport(){
     if(vertical)return;
     const tall=innerHeight>innerWidth;
     if(!dialog.open||pending||video.seeking||portrait===tall)return;
     pending={at:video.currentTime,paused:video.paused,mode:track.track.mode,rate:video.playbackRate};
     video.pause();
     // Keep the first cue of the replacement cut out of the native cue layer.
     captions('disabled');
     video.removeAttribute('poster');
     video.preload='auto';
     selectCut(tall);
     video.load()
   }
   function settle(){
     if(!dialog.open||video.seeking)return;
     if(pending){
       if(!pending.restoring||video.readyState<2||video.currentSrc!==video.src)return;
       const state=pending;
       pending=null;
       captions(state.mode);sync();
       if(!state.paused)play()
     }
     followViewport()
   }
   video.addEventListener('loadedmetadata',()=>{
     if(!pending||!dialog.open||video.currentSrc!==video.src)return;
     captions('disabled');
     video.playbackRate=pending.rate;
     pending.restoring=true;
     video.currentTime=Math.min(pending.at,video.duration);
     if(!video.seeking)settle()
   });
   video.addEventListener('seeked',settle);
   video.addEventListener('loadeddata',settle);
   video.addEventListener('error',()=>{if(dialog.open){if(pending)captions(pending.mode);pending=null;fallback.hidden=false}});
   window.addEventListener('resize',followViewport);
   matchMedia('(orientation: portrait)').addEventListener('change',followViewport);
   watch.setAttribute('aria-haspopup','dialog');
   watch.addEventListener('click',e=>{
     if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button)return;
     e.preventDefault();
     pending=null;
     if(enhanced)video.controls=false;
     dialog.showModal();sync();
     if(!track.hasAttribute('src'))track.src=track.dataset.src;
     captions('showing');
     if(vertical||innerWidth>innerHeight)video.poster=video.dataset.poster;
     selectCut(vertical||innerHeight>innerWidth);
     play();
   });
   dialog.querySelector('button').addEventListener('click',close);
   let toGallery=false;
   view.querySelector('.premiere a')?.addEventListener('click',()=>{toGallery=true;close()});
   dialog.addEventListener('click',e=>{if(e.target===dialog)close()});
   dialog.addEventListener('close',()=>{
     pending=null;
     video.pause();video.preload='none';video.removeAttribute('src');video.removeAttribute('poster');video.load();
     video.controls=true;
     if(toGallery)document.querySelector('.ad-grid a').focus({preventScroll:true});
     else watch.focus({preventScroll:true});
     toGallery=false
   });
 }
 // Native radios also filter via CSS without scripting. Preserve the selected
 // collection in the URL so Back and direct links yield the same list.
 const filters=document.querySelector('.filters');
 if(filters){
   const inputs=[...filters.querySelectorAll('input')];
   const status=document.querySelector('.directory [role=status]');
   function select(sync){
     const url=new URL(location.href);
     if(!sync){
       const selected=inputs.find(e=>e.value===url.searchParams.get('type'))||inputs[0];
       const target=document.getElementById(location.hash.slice(1));
       (target?.dataset.kind&&selected.value!==target.dataset.kind?inputs[0]:selected).checked=true
     }
     const value=inputs.find(el=>el.checked)?.value||'all';
     if(sync){
       url.hash='';
       if(value==='all')url.searchParams.delete('type');else url.searchParams.set('type',value);
       history.replaceState(null,'',url);
       // Start the newly filtered list at its first result, even from the sticky header.
       const list=filters.closest('.directory');
       if(list.getBoundingClientRect().top<0)list.scrollIntoView({block:'start',behavior:'instant'})
     }
     const visible=[...document.querySelectorAll('.roster .mini')].filter(el=>value==='all'||el.dataset.kind===value);
     status.textContent=visible.length+' projects shown';
   }
   filters.addEventListener('change',()=>select(true));
   window.addEventListener('pageshow',()=>select(false));
   select(false)
 }
 const back=document.querySelector('.back');
 if(back){
   // Carry only the originating collection through the pager. No shared
   // storage, so two tabs can explore different lists independently.
   const here=new URL(location.href),ref=document.referrer&&new URL(document.referrer);
   let origin=history.state?.collection||here.searchParams.get('from');
   if(ref?.origin===location.origin){
     if(/^\/work\/?$/.test(ref.pathname))origin=ref.searchParams.get('type')||'work';
     if(ref.pathname==='/')origin='home';
   }
   if(['home','work','flagship','capability'].includes(origin)){
     history.replaceState({...history.state,collection:origin},'');
     const filter=origin===document.querySelector('.story').dataset.kind?'?type='+origin:'';
     if(origin==='home'&&document.querySelector('.story').dataset.featured==='true'){
       back.href='/'+back.hash;
       back.querySelector('span').textContent='Back to Home'
     }else back.href='/work'+filter+back.hash;
     for(const link of document.querySelectorAll('.pager a,.engine-link a,.returns a,.map-link,.alerts,.practice a')){
       const target=new URL(link.href);target.searchParams.set('from',origin);link.href=target.pathname+target.search+target.hash
     }
   }
 }
 // Preserve a direct return to the selected card, even after an external deep link.
 function returnTarget(){
   if(!location.hash.startsWith('#project-'))return;
   const card=document.getElementById(location.hash.slice(1));
   if(!card)return;
   card.focus({preventScroll:true});
   card.scrollIntoView({block:'center',behavior:'instant'})
 }
 window.addEventListener('pageshow',returnTarget);
 window.addEventListener('hashchange',returnTarget);
 const enlarge=document.querySelector('.zoom'),imageView=document.querySelector('.image-view');
 if(enlarge&&imageView?.showModal){
   const panel=imageView.querySelector('.crop'),toggles=imageView.querySelectorAll('.switch');
   const show=full=>{
     panel.classList.toggle('full',full);
     toggles.forEach((button,i)=>button.setAttribute('aria-pressed',String(full===(i===0))))
   };
   enlarge.setAttribute('aria-haspopup','dialog');
   enlarge.addEventListener('click',event=>{
     if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button)return;
     event.preventDefault();show(true);imageView.showModal()
   });
   toggles.forEach((button,i)=>button.addEventListener('click',()=>show(i===0)));
   imageView.querySelector('.dismiss').addEventListener('click',()=>imageView.close());
   imageView.addEventListener('click',event=>{if(event.target===imageView)imageView.close()});
   imageView.addEventListener('close',()=>enlarge.focus({preventScroll:true}))
 }
 if(!window.PortfolioArt||!('IntersectionObserver' in window))return;
 // Each outcome has a finite entrance. Keep the finished plate at rest and
 // never rewind a measured result as the reader scrolls away from it.
 for(const plate of document.querySelectorAll('.plate,.thumb')){
   const id=plate.dataset.scene,variant=plate.dataset.variant;
   const card=plate.closest('.card'),canvas=plate.querySelector('canvas');
   const thumb=plate.matches('.thumb'),ctx=canvas.getContext('2d');
   if(!ctx)continue;
   let raf=0,start=0,photo,images,running=false,visible=false;
   function rest(){
     cancelAnimationFrame(raf);raf=0;start=0;running=false;
     plate.classList.remove('live','ready')
   }
   function draw(now){
     if(!visible||document.hidden||reduced.matches||!running)return rest();
     if(!start)start=now;
     const u=(now-start)/(thumb?1050:id==='brickhouse'?4550:card?1540:1740);
     if(u>=1)return rest();
     const phase=.14+.23*Math.sin(u*Math.PI)**2;
     const trace=id==='mail-criteria'?Math.sin(u*Math.PI)**2:0;
     const square=thumb&&innerWidth<=740;
     if(thumb){
       const central=['mail-criteria','brickhouse','gtm-engine'].includes(id);
       if(square&&!['routing','direct-mail'].includes(id)){
         ctx.setTransform(600/760,0,0,.5,(central?-220:-440)*600/760,0)
       }else ctx.setTransform(.5,0,0,.5,0,0)
     }
     PortfolioArt.draw(ctx,id,phase,u,photo,square?'square':!thumb&&id==='rouge'&&innerWidth<=740?'booking':variant||undefined,trace);
     if(u>=(id==='dnc'?PortfolioArt.coverageEnd:.38))plate.classList.add('ready');
     plate.classList.add('live');
     raf=requestAnimationFrame(draw)
   }
   function load(src){
     const img=new Image();img.src='https://lpcreations.github.io/loganpack-assets/v3/assets/'+src+'.webp';return img.decode().then(()=>img)
   }
   async function play(){
     if(running||reduced.matches||document.hidden)return;
     visible=true;running=true;
     if(!images&&id==='brickhouse')images=Promise.all([load('brick-web'),load('brick-meeting')]).then(([a,b])=>{a.room=b;return a});
     if(!images&&id==='digital')images=Promise.all([load('films/digital'),load('digital/yard'),load('digital/letter')]).then(([a,b,d])=>Object.assign(a,{yard:b,letter:d}));
     if(!images&&id==='rouge')images=load('rouge-consultation');
     if(images){try{photo=await images}catch{return rest()}}
     if(running&&!raf)raf=requestAnimationFrame(draw)
   }
   if(card){
     card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')play()});
     card.addEventListener('pointerleave',rest);
     card.addEventListener('focus',()=>{if(card.matches(':focus-visible'))play()});
     card.addEventListener('blur',rest)
   }
   if(!thumb&&(!card||matchMedia('(pointer:coarse)').matches)){
     let first=true;
     new IntersectionObserver(([item])=>{
       visible=item.isIntersecting;
       if(!visible)rest();
       else if(first&&item.intersectionRatio>.21){first=false;play()}
     },{threshold:[0,.22]}).observe(plate)
   }
   reduced.addEventListener('change',()=>{if(reduced.matches)rest()});
   document.addEventListener('visibilitychange',()=>{if(document.hidden)rest()})
 }
})();
