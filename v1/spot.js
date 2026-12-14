// Controls for the supplied 9:16 film. Keep the caption track and story
// visible together in the same frame when the viewer enters fullscreen.
(()=>{
 const dialog=document.querySelector('.spot');
 if(!dialog)return;
 const $=s=>dialog.querySelector(s),frame=$('.viewer'),video=$('video'),cc=$('.cc'),range=$('input');
 const toggle=$('.toggle'),expand=$('.expand'),clock=$('.timecode'),track=video.textTracks[0];
 const play=toggle.innerHTML;
 const time=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
 const updateTime=()=>{
   const t=video.currentTime||0;
   clock.textContent=time(t);range.value=t;
   range.style.setProperty('--progress',100*t/Number(range.max)+'%');
   range.setAttribute('aria-valuetext',time(t)+' of '+time(range.max))
 };
 const updatePlay=()=>{
   toggle.innerHTML=video.paused?play:'<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="4"><path d="M8 4v16M16 4v16"/></svg>';
   toggle.setAttribute('aria-label',video.paused?(video.ended?'Replay':'Play'):'Pause')
 };
 const updateCC=()=>cc.setAttribute('aria-pressed',String(track.mode==='showing'));
 const flip=()=>video.paused?video.play().catch(()=>updatePlay()):video.pause();
 const seek=t=>{if(video.readyState)video.currentTime=Math.max(0,Math.min(t,video.duration))};
 const fullscreen=()=>document.fullscreenElement===frame||document.webkitFullscreenElement===frame;
 const exit=()=>document.exitFullscreen?.()||document.webkitExitFullscreen?.();
 const size=()=>expand.setAttribute('aria-label',fullscreen()?'Exit fullscreen':'Enter fullscreen');
 async function enlarge(){
   try{
     if(fullscreen())return await exit();
     if(frame.requestFullscreen&&document.fullscreenEnabled)await frame.requestFullscreen();
     else if(frame.webkitRequestFullscreen)frame.webkitRequestFullscreen();
     else video.webkitEnterFullscreen?.()
   }catch(e){expand.hidden=true}
 }
 if(!document.fullscreenEnabled&&!frame.webkitRequestFullscreen&&!video.webkitEnterFullscreen)expand.hidden=true;
 toggle.onclick=video.onclick=flip;expand.onclick=enlarge;
 range.oninput=()=>seek(+range.value);
 range.onkeydown=e=>{
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
     e.preventDefault();seek(video.currentTime+(e.key==='ArrowLeft'?-5:5))
   }
 };
 cc.onclick=()=>{track.mode=track.mode==='showing'?'disabled':'showing';updateCC()};
 video.textTracks.addEventListener('change',updateCC);
 frame.addEventListener('keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey)return;
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
     if(e.target!==range){e.preventDefault();seek(video.currentTime+(e.key==='ArrowLeft'?-5:5))}
   }else if(e.key==='k'||(e.key===' '&&!e.target.closest('button'))){e.preventDefault();flip()}
   else if(e.key==='c')cc.click();
   else if(e.key==='f')expand.click()
 });
 document.addEventListener('fullscreenchange',size);
 document.addEventListener('webkitfullscreenchange',size);
 dialog.addEventListener('close',()=>{if(fullscreen())exit()});
 for(const event of ['play','pause','ended','emptied'])video.addEventListener(event,updatePlay);
 for(const event of ['timeupdate','loadedmetadata','seeked','emptied'])video.addEventListener(event,updateTime);
 updateTime();updatePlay()
})();
