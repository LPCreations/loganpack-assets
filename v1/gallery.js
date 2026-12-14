// Links still open full-size creatives without scripting. Keep the visible ad
// and its caption together when switching over a slow connection.
(()=>{
 const view=document.querySelector('.ad-view');
 if(!view?.showModal)return;
 const cards=Array.from(document.querySelectorAll('.ad-grid a'));
 const preview=view.querySelector('.original'),text=view.querySelector('p'),status=view.querySelector('[role=status]');
 const [prev,next]=view.querySelectorAll('.ad-controls button');
 let initiator,current=0,start;
 function select(i){
   current=(i+cards.length)%cards.length;
   const link=cards[current],thumb=link.querySelector('img');
   const img=new Image(1440,1800);
   img.alt=thumb.alt;img.src=thumb.currentSrc||thumb.src;
   preview.replaceChildren(img);preview.href=link.href;
   const full=new Image;full.src=link.href;
   full.decode().then(()=>{if(img.isConnected)img.src=full.src}).catch(()=>{});
   status.textContent=(current+1)+' / '+cards.length;
   text.replaceChildren(...link.querySelector('figcaption').cloneNode(true).childNodes)
 }
 cards.forEach((link,i)=>{
   link.setAttribute('aria-haspopup','dialog');
   link.addEventListener('click',e=>{
     if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
     e.preventDefault();initiator=link;select(i);view.showModal()
   })
 });
 prev.onclick=()=>select(current-1);next.onclick=()=>select(current+1);
 view.querySelector('.dismiss').onclick=()=>view.close();
 view.onkeydown=e=>{
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();select(current+(e.key==='ArrowRight'?1:-1))}
 };
 preview.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 preview.addEventListener('touchend',e=>{
   if(!start||e.changedTouches.length!==1)return;
   const end=e.changedTouches[0],dx=end.clientX-start.clientX;
   if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(end.clientY-start.clientY)*1.35){
     if(e.cancelable)e.preventDefault();
     select(current+(dx<0?1:-1))
   }
   start=null
 },{passive:false});
 view.addEventListener('click',e=>{if(e.target===view)view.close()});
 view.addEventListener('close',()=>initiator.focus({preventScroll:true}))
})();
