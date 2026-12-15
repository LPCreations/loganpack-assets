// Original outcome illustrations, shared by the cover plates, live canvases and film cuts.
// Geometry is in a 1200 × 760 space. The artwork has no dependency on network services.
(()=>{
 const coverageEnd=.72,tau=Math.PI*2,clamp=v=>Math.max(0,Math.min(1,v));
 const curves={digital:['#28100e','#a13321','#ffd488'],'gtm-engine':['#091331','#2848dc','#a1f7ff'],attribution:['#031e27','#006954','#94ffe7'],'data-reliability':['#190739','#6231bb','#dfc4ff'],routing:['#081153','#354df8','#b5e4ff'],'direct-mail':['#032829','#097b71','#9df7ce'],'mail-criteria':['#631608','#f2722f','#ffed9a'],vapi:['#05252b','#067c7a','#a9f8df'],brickhouse:['#251210','#bd581a','#ffdf65']};
 Object.assign(curves,{"oxford":["#041f47","#126ccc","#b4eeff"],"credit":["#3b190b","#ac4a13","#ffd697"],"dnc":["#012d35","#04877b","#69ffbd"],"migration":["#491309","#d9460b","#ffcd77"],"dashboard":["#091751","#344de0","#a6eaff"],"mcp":["#170b34","#662cd3","#e5cdff"],"reviews":["#420d0b","#ac3621","#ffd1a3"],"rouge":["#300716","#9b113d","#ffbea7"],"joyce":["#491907","#d55915","#ffdb91"]});
 const points=(()=>{let s=87;return Array.from({length:6000},()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296))})();
 const staticCache=new Map;
 function draw(ctx,id,phase=0,reveal=1,photo,variant,scroll=0){
  const c=ctx,[dark,lit,flake]=curves[id],t=phase*tau,e=clamp(reveal),ease=x=>1-(1-clamp(x))**3;
  const {sin,cos}=Math;
  const grad=(x,y,X,Y,...stops)=>{let g=c.createLinearGradient(x,y,X,Y);stops.forEach((s,j)=>g.addColorStop(j/(stops.length-1),s));return g};
  const glow=(x,y,r,col)=>{let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
  const ellipse=(x,y,a,b,fill,stroke,w=1)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,tau);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke()}};
  const path=(d,col,line,w=1)=>{let p=new Path2D(d);if(col){c.fillStyle=col;c.fill(p)}if(line){c.lineWidth=w;c.strokeStyle=line;c.stroke(p)}};
  const rect=(x,y,w,h,col,r=0)=>{c.fillStyle=col;if(!r){c.fillRect(x,y,w,h);return}c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
  const stroke=(col,w=1)=>{c.strokeStyle=col;c.lineWidth=w;c.stroke()};
  const shift=(x,y,cb)=>{c.save();c.translate(x,y);cb();c.restore()};
  const star=(x,y,k)=>shift(x,y,()=>{glow(0,0,k*3,'#ffffffb8');c.scale(k/10,k/10);path('M0 -17 Q1 -1 12 0Q1 1 0 17Q-1 1 -12 0Q-1 -1 0 -17','#fff')});
  function sky(){
    rect(0,0,1200,760,grad(0,760,820,-120,dark,dark,lit));
    glow(640+(id==='routing'?0:45*cos(t)),247,529,lit+'b3');
    for(let j=0;j<250;j++){
      const x=points[3*j]*1200,y=points[j*3+1]*760;
      const w=points[j*3+2]**6*2+.8;rect(x,y,w,w,'#ffffff60')
    }
  }
  function glass(x,y,w,h,angle,shade){
   const r=w*.5,H=h,a=w*.159;
   shift(x,y,()=>{
     const g=grad(-r,0,r,0,'#96eaff','#275bf4','#152bc6','#72adff','#2745ff','#1221ab','#628bff','#d9fcff');
     c.beginPath();c.ellipse(0,-H,r,a,0,Math.PI,tau);
     c.lineTo(r,0);c.ellipse(0,0,r,a,0,0,Math.PI);c.closePath();
     c.save();c.clip();rect(-r,-H-a,w,H+2*a,g);
     for(let i=-35;i<35;i++){
       const A=Math.PI*i/70,B=A+Math.PI/70,xa=r*sin(A),xb=r*sin(B);
       rect(xa,-H-a,xb-xa,H+2*a,grad(xa,0,xb,0,'#07157c86','#2547ec33','#c3ecff99','#ffffff11'));
     }
     rect(-r,-H-a,w,H+2*a,grad(0,-H-a,0,a,'#ade9ff80','#273bff00','#061452b0','#030e6ef3'));
     for(let j=0;j<5;j++)ellipse(0,a*.18-j*10,r,a,null,'#6c8aff55',1.1);
     glow(sin(angle)*.71*r,-H*.72,w*.29,'#9beaff4d');

     c.restore();
     ellipse(0,-H,r,a,grad(-r,-H-22,r,-H+40,'#dbf7ff','#f7fbff','#799dff','#3351ff'), '#bfedff',3);
     ellipse(0,-H,r-15,a-7,grad(0,-H-a,0,-H+a,'#2556fb','#809eff','#ecffff'), '#ffffff9e',2);
     for(let k=0;k<8;k++)ellipse(0,-H,(r-14)*(1-k*.105),(a-8)*(1-k*.105),null,'#dcffff4d',1.5);
     if(shade)ellipse(0,-H,r,a,'#00106519');
     star(-r*.82,-H-a*.52,14)
   })
  }
  // Four illuminated strands meet at a machined iris. Each strand terminates
  // underneath its own outcome. The same lens carries through the film.
  function engine(){
    const pulse=sin(Math.PI*e)**2,turn=(phase-.14)*tau;
    rect(0,0,1200,760,grad(150,0,1120,760,'#091331','#091541','#060f29'));
    glow(597,364,500,'#233feb99');
    glow(738,318,367,'#0460e866');
    for(let i=0;i<445;i++){
      const x=points[i*3]*1200,y=points[i*3+1]*760,q=points[i*3+2];
      ellipse(x,y,q*1.55,q*1.55,'#b3f4ff42')
    }
    const cx=600,cy=377;
    for(let j=0;j<4;j++){
      const right=j%2,down=j>=2,sy=down?1:-1,sx=right?1:-1;
      const color=['#9afaff','#ffbf79','#aba4ff','#79ffd9'][j];
      c.save();c.translate(cx,cy);c.scale(sx,sy);
      // Each light has paired strokes, one reflected inside its glass housing.
      const end=variant==='share'?328:variant==='square'?306:right?411:417,a=['share','lens','square'].includes(variant)?158:down?144:102;
      const g=grad(105,0,425,0,'#304bed','#4382ff',color);
      for(let k=0;k<35;k++){
        const s=k/34,r=sin(s*Math.PI);
        c.beginPath();c.moveTo(40,69);
        c.bezierCurveTo(212+s*27,162-214*s+22*sin(t+.5*j),275+s*94,18+13*sin(s*tau+t),end,a);
        c.globalAlpha=.22+.7*r**4;
        stroke(g,k%6===0?1.75:.76)
      }
      c.globalAlpha=1;
      for(let i=1;i<66;i++){
        const s=(.1+i*.618+.16*turn)%1,u=1-s,v=points[i+j*57];
        const x=40*u**3+3*u**2*s*(212+27*v)+3*u*s**2*(275+94*v)+end*s**3;
        const y=69*u**3+3*u**2*s*(162-214*v+22*sin(t+.5*j))+3*u*s**2*(18+13*sin(v*tau+t))+a*s**3;
        ellipse(x,y,1.7,1.7,i%3?'#ffffff':color)
      }
      glow(end,a,81,color+'a0');ellipse(end,a,14,14,'#0d1531',color,2);
      ellipse(end,a,8,8,'white');star(end,a,16);
      c.restore();
    }
    c.save();c.translate(cx,cy);
    const mag=variant==='square'?1.72:variant==='lens'?1.22:1;
    c.scale(mag,mag);c.rotate(.08*turn);
    const silver=grad(-84,-137,99,142,'#f5ffff','#7bafff','#1b3384','#46e9ff','#f1fff7','#4459e0','#e0ffff');
    const orbit=(r,fill,line,w)=>ellipse(0,0,r,r,fill,line,w);
    glow(0,0,265,'#3728ffcd');
    orbit(207,null,'#94ebff3a',1);orbit(192,null,'#abbcff80',1);
    for(let i=0;i<120;i++){
      c.rotate(tau/120);rect(-.7,182,i%5?1:2,i%5?5:12,i%5?'#9dddff75':'#e4faff')
    }
    orbit(175,'#030e33',silver,4);
    orbit(164,'#142883','#4c73ff',1.4);orbit(160,'#131f7e',silver,4);
    c.rotate(turn*.53+.25*pulse);
    const blade=grad(11,-158,90,-12,'#bcf7ff','#457cff','#1c26ad','#081338','#3456d8');
    const edge=grad(10,-151,76,-31,'#fcffff','#86aaff','#2432b6');
    for(let i=0;i<32;i++){
      c.rotate(tau/32);
      path('M0 -155 Q68 -150 83 -54 L56 -24 Q51 -122 0 -155',blade,edge,1.1);
      path('M10 -151 Q61 -129 70 -56',null,'#d5e9ff78',1.5)
    }
    orbit(93,'#0b144c',silver,5);orbit(85,'#071136','#3c84ff',3);
    glow(0,0,101,'#1970ff');orbit(63,'#3459e7','#95edff',3);
    for(let j=0;j<4;j++){
      c.rotate(tau/4);
      path('M0 0 L0 -59 A59 59 0 0 1 59 0 Z',grad(0,-59,52,-2,'#0b1458','#1785f1',['#a1edff','#ffcf8a','#73ffe8','#a5abff'][j]))
    }
    glow(0,0,73,'#bbfcff');star(0,0,19+pulse*4);c.restore()
  }
  // A matched pair of 100 windows shows the share of web leads
  // with a known source. Keep the approximate starting value in the label.
  function attribution(){
    if(variant==='square'){
      rect(0,0,1200,760,'#02282e');glow(815,390,365,'#0b7f759f');
      for(let side=0;side<2;side++)for(let i=0;i<100;i++){
        const x=480+side*422+i%10*27.5,y=244+Math.floor(i/10)*27.5;
        rect(x,y,24,24,i<(side?99:3)?'#b3ffdf':'#397076',5)
      }
      path('M776 383H862 M831 350L862 383L831 416',null,'#cdffed',13);return
    }
    rect(0,0,1200,760,grad(0,0,1180,690,'#031e27','#053940','#021b22'));
    const wave=sin(Math.PI*e)**2;
    for(let side=0;side<2;side++){
      const count=side?99:3,cx=side?886:314,cy=347;
      glow(cx,cy,402,side?'#10b79e7d':'#006d8491');
      c.save();c.translate(cx,cy);c.transform(1,side?-.1:.1,0,.845,0,0);
      rect(-224,-220,448,462,'#004147',28);rect(-224,-224,448,448,'#091e29',28);
      rect(-222,-222,444,444,grad(-212,-180,201,221,'#598798','#a6eadb','#072b31','#128487'),27);
      rect(-219,-219,438,438,'#022531',26);
      const ice=grad(-155,-200,170,221,'#fcffe3','#94ffe7','#16ead1');
      for(let j=0;j<100;j++){
        const x=j%10*41-201,y=Math.floor(j/10)*41-201,on=j<count;
        const dy=on?7+wave*(9+9*sin(.5*(j%10)+t)):0;
        rect(x-2,y-1,37,38,'#0d5460',7);rect(x-2,y-3,37,38,'#061a27',7);
        rect(x,y-dy,33,33+dy,on?'#11908b':'#114454',6);
        rect(x,y-dy,33,31,on?ice:'#215661',6);
        rect(x+3,y-dy+2,27,2,on?'#ffffff':'#39707b',2);
        if(on&&j%19===1)star(x+7,y-dy+4,8)
      }
      c.restore()
    }
    path('M550 347H646 M622 323L646 347L622 371',null,'#bafff0',6)
  }
  function conversion(){
   sky();
   const headed=!variant,rise=7.6/11.3,base=headed?621:602,h=headed?333:397,y0=base-h*rise,y1=base-h;
   glow(595,640,501,'#5a84ff73');
   // Two observed levels only. Use only the two reported endpoints.
   glass(260,base,336,h*rise,2,true);
   glass(940,base,336,h,0,false);
   const at=y1;
   c.beginPath();c.moveTo(430,y0);c.lineTo(600,y0);c.lineTo(600,at);c.lineTo(772,at);
   c.lineJoin='round';stroke('#c5e6ffcd',3.5);
   ellipse(430,y0,6,6,'#f1f6ff');
   ellipse(772,at,6,6,'#f1f6ff');
   c.beginPath();c.moveTo(600,y0);c.lineTo(600,at);
   stroke('#ffffff',4.2);
   // Only light travels. Both column tops and the connector stay fixed.
   const travel=170+y0-at+172,step=clamp((e-.06)/.84),dist=travel*step*step*(3-2*step);
   const cx=dist<170?430+dist:dist>travel-172?772-(travel-dist):600;
   const cy=y0-Math.min(y0-at,Math.max(0,dist-170));
   glow(cx,cy,60,'#9aefffc4');glow(cx,cy,24,'#efffffad');
   ellipse(cx,cy,10,10,'#ffffff');star(cx,cy,12);
   rect(0,0,1200,760,grad(0,550,0,760,'#09176100','#040b45de'))
  }
  // A fine-line, engraved note. The bank, serial and denomination are intentionally absent.
  function engraving(){
    if(staticCache.has('face'))return staticCache.get('face');
    const el=document.createElement('canvas');el.width=1500;el.height=816;
    const b=el.getContext('2d');b.scale(2,2);b.translate(375,204);
    let g=b.createLinearGradient(-370,213,341,-202);g.addColorStop(0,'#259c81');g.addColorStop(.57,'#b9f6cf');g.addColorStop(1,'#70c7a4');
    b.fillStyle=g;b.fillRect(-375,-204,750,408);
    for(let j=0;j<4;j++){b.strokeStyle='#12594fbf';b.lineWidth=j?1:3;b.strokeRect(-355+j*4,-184+j*4,710-8*j,368-8*j)}
    for(let j=0;j<124;j+=3){
      b.beginPath();for(let i=-339;i<340;i+=3){const a=i*.04+j*.024,y=j*2.36-144+16*cos(a)*cos(j*.14);b.lineTo(i,y)}
      b.strokeStyle='#065f5e59';b.lineWidth=1.1;b.stroke()
    }
    for(let j=0;j<90;j+=2){b.beginPath();b.ellipse(0,0,67,159,Math.PI*j/90,0,tau);b.strokeStyle='#074e46a3';b.lineWidth=1.4;b.stroke()}
    b.beginPath();b.arc(0,0,111,0,tau);b.fillStyle='#0d5251';b.fill();b.strokeStyle='#d3ffbd';b.lineWidth=5;b.stroke();
    b.fillStyle='#dbffbf';b.fill(new Path2D('M-73 -6L0 -73 73 -6 61 6 0 -48 -61 6ZM-50 3L0 -39 50 3V57H13V15H-13V57H-50Z'));
    for(let side of [-1,1]){b.beginPath();b.arc(237*side,0,29,0,tau);b.fillStyle='#074c45';b.fill();b.strokeStyle='#c4ffbc';b.lineWidth=4;b.stroke()}
    staticCache.set('face',el);return el
  }
  // Tall faces are made of fine engraved edges. Both piles use a single USD scale.
  function stack(){
    if(variant!=='isolated'){sky();glow(705,394,640,'#28c49652')}
    function pile(x,y,w,h,highlight,ratio){
      shift(x,y,()=>{
        c.scale(w/1200,w/1200);
        const z=h*1200/w;
        c.save();c.translate(0,14);c.scale(1,.29);glow(0,0,662,'#000a0cd9');c.restore();
        const pair=variant!=='single'&&variant!=='isolated';
        const sx=.92,sy=pair?.159:.27,bx=.771,by=pair?.235:.39;
        const left=-sx*375-bx*204,front=-sx*375+bx*204,right=-left;
        const low=375*sy+204*by,edge=375*sy-204*by;
        const spread=highlight&&!pair?Math.sin(Math.PI*e)*32:0;
        for(const side of [0,1]){
          const x0=side?front:left,x1=side?right:front,slope=side?-sy/sx:by/bx;
          c.save();c.transform(1,slope,0,1,x0,side?low:edge);
          const W=x1-x0;
          rect(0,-z,W,z+1,side?grad(0,0,W,0,'#71d299','#3a936e','#0b645a','#157969','#6eb483') :grad(0,-z,0,0,'#28957f','#105c56','#023934'));
          // A few broad paper edges remain distinct after downsampling on a phone.
          for(let j=9;j<z-4;j+=w<800?41:23){
            rect(0,-j,W,4,'#043c3d85');
            rect(0,3.8-j,W,2.4,'#d5fecd61')
          }
          rect(0,-z,W,z,grad(0,0,0,-z,'#011d1cc4','#16443b00','#73ff8811'));
          if(highlight&&scroll>0){
            const at=z*ratio,part=clamp(scroll*1.22)*(z-at);
            rect(0,-at-part,W,part,'#b5ffad57');
            rect(0,-at,W,5,'#e4ffaf');rect(0,-at-part,W,5,'#e4ffaf')
          }
          c.restore()
        }
        for(const spreadY of [0,spread*.43,spread]){
          c.save();c.transform(sx,-sy,bx,by,0,-z-spreadY);
          c.drawImage(engraving(),-375,-204,750,408);
          if(!highlight)rect(-375,-204,750,408,'#01383647');
          c.restore();if(!spread)break
        }
        if(highlight)star(-left*.88,-z-30,14+6*cos(t))
      })
    }
    if(variant==='single'||variant==='isolated'){
      pile(603,500,1125,97+157*ease(e),true,.699);
      return
    }
    const ratio=13063881.09/18815842.03;
    const base=variant==='featured'?523:554,scale=variant==='featured'?324:273;
    pile(331,base,585,scale*ratio,false,ratio);
    pile(869,base,585,scale*(ratio+(1-ratio)*ease(e)),true,ratio);
    if(variant==='featured')return;
    rect(0,607,1200,153,grad(0,607,0,754,'#021d1e44','#021d1ef2'));
    rect(84,607,1032,3,'#a0efd7c2');
    for(const x of [331,869])ellipse(x,608.5,5,5,'#ceffe8');
  }
  function mail(){
   rect(0,0,1200,760,grad(260,730,949,-35,'#571a12','#932c12','#bf461b'));
   glow(512,309,668,'#ff8f343d');
   for(let j=0;j<42;j++){
     c.beginPath();c.moveTo(242+j*44,-30);c.lineTo(-602+j*44,820);stroke('#ffdfa31e',1.4)
   }
   // Each slot remains present. Only sixteen seals ever catch the light.
   const y0=variant==='array'?212:302;
   for(let j=0;j<18;j++){
     const x=variant==='square'?600+(j%3-1)*214:150+180*(j%6);
     const y=variant==='square'?90+116*Math.floor(j/3):y0+165*Math.floor(j/6);
     const f=j<16?1:0;
     const light=f&&scroll>0?clamp(1-Math.abs((j+1)/17-scroll)*7):0;
     shift(x,y-f*5,()=>{
       if(variant==='square')c.scale(1.1,.84);
       rect(-78,-53,156,112,f?'#380e0b43':'#ffcfae17',9);
       if(!f){
         c.save();c.strokeStyle='#ffe3c8bd';c.lineWidth=3.1;
         c.beginPath();c.roundRect(-76,-54,152,106,7);c.stroke();c.restore();
         path('M-74 -46L0 13 74 -46M-74 48L-13 -2M74 48L13 -2',null,'#ffe8c4a6',2.6);return
       }
       c.save();c.globalAlpha=f;
       if(light)glow(0,5,142,'#ffde8e6c');
       rect(-76,-37,152,106,grad(0,-40,0,89,'#5a150b70','#45130fd2'),8);
       rect(-76,-51,152,108,grad(-80,-37,88,61,'#f5ae5e','#b03e13','#ffca72'),7);
       rect(-76,-54,152,106,grad(-76,-40,79,0,'#ffb660','#ffe7a8','#f3af4a'),7);
       path('M-76 48L-3 -12Q0 -16 4 -12L76 48Q75 52 68 52H-69Q-76 52 -76 48',grad(0,-7,0,53,'#f5a254','#ffdf8c'),'#ffe6a4',1.6);
       path('M-76 -47L-3 19Q0 22 3 19L76 -47Z','#912b155c');
       path('M-76 -48Q-76 -54 -69 -54H69Q76 -54 76 -48L8 5Q0 12 -8 5Z',grad(-54,26,32,-55,'#ffce6f','#fff9de','#ffedb9'),'#fff6c7',1.6);
       ellipse(0,5,13,13,'#9e30119c');
       ellipse(0,3,12,12,grad(-4,-9,7,10,'#fd9242','#a82e10','#dc5319'),'#ffb548',1.7);
       ellipse(0,3,7,7,null,'#ffbc5a',1.1);
       if(light>.02){
         glow(0,3,61*light,'#fff59888');
         star(-7,0,13*light)
       }
       const glint=clamp(1-Math.abs(.16+sin(t)*.5-j/20)*5);
       if(glint>.12){c.globalAlpha=f*glint;path('M-69 -53H69L14 -18H-32Z','#fffee8a5')}
       c.restore()
     })
   }
  }
  function voice(){
    const centered=variant==='featured',center=centered?600:variant==='square'?820:845;
    sky();glow(721,402,474,'#01cbcb55');
    shift(center,380,()=>{
      for(let j=0;j<9;j++){
        const r=275+j*43+24*cos(t);
        ellipse(0,0,r,r,null,'#89ffef26',2)
      }
    });
    c.save();c.beginPath();c.rect(centered?0:475,0,1200,760);c.clip();
    for(let j=0;j<65;j++){
      let h=(j/64-.5)*2;
      c.beginPath();
      for(let i=0;i<=1200;i+=5){
        const v=i/1200,s=centered?.68+.31*cos(v*tau*2):Math.exp(-(((v-.40)/.21)**2));
        const wave=sin(v*30+t-3*h)+.52*sin(v*19-t+h)+.31*cos(v*71+t*2-h);
        const u=(.24+.89*(1-h*h))*(.08+.92*s)*wave*130;
        c.lineTo(i,378+h*40+u+(1-ease(e))*64*cos(t+v*17))
      }
      stroke(j===27?'#d2ffc892':j%7?'#56fff44f':'#aaffe2a1',j===27?4:1.9);
    }
    c.restore();
    if(!centered)rect(0,0,625,760,grad(405,0,625,0,'#021d25','#021d25dc','#021d2500'));
    shift(center,380,()=>{
      glow(0,0,380,'#83ffe64e');
      ellipse(0,0,300,300,'#041c27','#91ffde83',2);
      ellipse(0,0,160,160,grad(-120,-190,180,176,'#188f85','#065156','#092531','#021b26'),'#82efcc',2);
      const a=-Math.PI/2;
      // Equal-angle scales for the old service and the AI agent.
      for(const [r,share,col] of (variant==='hours'?[[243,.6,'#acffd6']]:[[198,.357,'#ffcb85'],[264,.542,'#acffd6']])){
        const arc=(s,tone,w)=>{c.beginPath();c.arc(0,0,r,a,a+tau*s);stroke(tone,w)};
        arc(1,'#1b464c',48);
        const measured=share;
        arc(measured,col,48);
        const edge=a+tau*measured;
        const sweep=a+tau*measured*e;
        if(e<1)glow(r*cos(sweep),r*sin(sweep),52,'#ffffffae');
        for(let i=a;i<edge-.01;i+=.037){
          c.beginPath();c.moveTo(cos(i)*(r+6),sin(i)*(r+6));c.lineTo(cos(i)*(r+24),sin(i)*(r+24));stroke('#00143466',1.8)
        }
        // Both arcs share a zero mark. Stop at the measured angles.
        glow(r*cos(edge),r*sin(edge),43,'#fffedd70');
        const ax=r*cos(edge),ay=r*sin(edge);
        if(r===198){
          rect(ax-25,ay-25,50,50,'#061c22');rect(ax-19,ay-19,38,38,col)
        }else ellipse(ax,ay,24,24,col,'#061c22',6)
      }
      if(variant==='handset'){c.scale(1.06,1.06)}
      else c.scale(.77,.77);
      c.rotate(.05*cos(t));
      path('M-107 -85 Q-100 -113 -80 -113 L-46 -113 Q-32 -113 -29 -99 L-17 -49 Q-14 -40 -23 -32 L-48 -12 Q-30 26 13 48 L35 22 Q40 16 50 18 L99 31 Q112 33 112 47 V80 Q110 107 86 108 C-10 113 -119 10 -107 -85Z','#ebffcd');

    })
  }
  function lights(){
    rect(0,0,1200,760,grad(20,540,1270,35,'#130933','#29115a','#6941bc'));
    glow(921,364,547,'#6b5eff99');
    for(let i=0;i<28;i++){
      c.beginPath();c.ellipse(851,429,348+i*24,354+i*16,-.6,0,tau);stroke('#c1a0ff23',1.2)
    }
    rect(0,0,650,760,grad(0,0,650,0,'#160c37','#1c0e3c00'));
    shift(847,variant?368:433,()=>{
      if(!variant)c.scale(.872,.872);
      // Each socket is one scheduled job. Switch the lamps on once, row by row.
      for(let j=0;j<64;j++){
        const x=(j%8-3.5)*77,y=(Math.floor(j/8)-3.5)*77;
        const light=clamp((e*71-j)/7),q=sin(Math.PI*light);
        shift(x,y,()=>{
          ellipse(0,9,36,37,'#10032180');
          ellipse(0,0,34,34,'#230c4e','#a48cdf',3);
          ellipse(0,0,24,24,grad(0,-24,0,24,'#593192','#190838'));
          if(!light)return;
          c.globalAlpha=light;
          ellipse(0,4,35,35,grad(-19,-21,12,37,'#fff3ff','#774dd3','#3c187d','#b49dff'));
          ellipse(0,0,34,34,grad(-10,-36,21,32,'#fbdeff','#8068ed','#ba98fe','#eee8ff'),'#432590',2);
          ellipse(0,0,28,28,'#351870','#bb8aff',2);
          const g=c.createRadialGradient(-10,-14,0,3,3,27);
          g.addColorStop(0,'#ffffff');g.addColorStop(.28,'#fcefff');g.addColorStop(.76,'#d39dff');g.addColorStop(1,'#9465ff');
          ellipse(0,-1,24,24,g,'#fffaff',1.6);
          if(q>0)glow(0,0,84*q,'#f1eeffbf');
          ellipse(-7,-14,10,5,'#ffffffc7');
          if(q>.63&&(j%5===0))star(0,-7,q*14)
        })
      }
    })
  }
  // Nine illustrations. HTML labels share a center or a clear left column.
  function edition(){
    sky();
    const centered=['dashboard','migration','reviews'].includes(id)&&variant!=='square';
    const x=centered?600:853,y=378,s=e,light=flake+'99';
    const contour=(a,b,d,r,angle=0)=>{c.beginPath();c.ellipse(a,b,d,r,angle,0,tau);stroke(flake+'23',1.2)};
    shift(x,y,()=>{
      if(!['dnc','dashboard','migration'].includes(id))for(let i=0;i<17;i++)contour(0,0,333+i*21,330+i*21);
      glow(0,0,455,flake+(id==='joyce'?'23':'50'));
      c.save();c.scale(1,.14);glow(0,2090,367,'#050417ce');c.restore();
      if(id==='oxford'){
        // Gabled glass, with separate front and back faces.
        c.translate(0,-74);c.scale(.93,.9);
        const shape='M-239 -49 L0 -273 239 -49V236H-239Z';
        for(let j=23;j>=0;j--){
          shift(3*j,-2.8*j,()=>{
            path(shape,j===0?grad(-207,-201,149,296,'#e2faff','#64a9f3','#003878','#082763'):grad(-40,-233,26,281,'#effcff','#3689e9','#033970','#399afa'),j%3?'#c9ffff29':light,2)
          })
        }
        for(let j=-14;j<=14;j++){
          const z=j*16,top=-267+Math.abs(z)*.94;
          rect(z-7,top,14,230-top,grad(z-7,0,z+7,0,'#e5f9ff88','#8aceff00','#084791b7'));
        }
        // The two banks of 100 panes share the same sill and height.
        rect(-239,-47,478,283,'#041639e8');
        for(let j=0;j<2;j++){
          const left=j?13:-223,n=j?Math.round(3+96*ease((s-.07)/.9)):3;
          const glass=grad(0,-36,0,229,'#e3fffc','#6de6ff','#8eb8ff');
          for(let i=0;i<n;i++)rect(left,222-i*2.52,210,2.45,glass);
          for(let i=1;i<6;i++)rect(left+35*i,-31,2,256,'#05267382');
          const line=222-(n-1)*2.52;
          rect(left,line-7,210,14,'#061b40');
          rect(left,line-3,210,8,j?'#f4ffff':'#ffcb6d');
          if(j)glow(left+102,line,57,'#eeffff59')
        }
        rect(-239,235,478,3,'#80bce9');rect(-4,-47,8,278,'#d3fbff');
        path('M-284 3L0 -263 284 3',null,'#143e81',42);
        path('M-284 -8L0 -274 284 -8',null,'#d5f6ff',29);
      }else if(id==='credit'){
        // Equal tab spacing across the eight files. The front jacket
        // stays still beneath the refresh count as the tabs spread out.
        c.translate(-15,0);
        for(let j=7;j>=0;j--){
          const span=.5+.5*ease(s/.85),x=(j-3.5)*80*span;
          const y=-205-j*4;
          shift(x,y,()=>{
            rect(-36,-68,72,155,grad(-31,-65,33,0,'#ffefc2','#f79442','#c55816'),12);
            rect(-31,-61,62,128,'#bb581b',8);
            rect(-15,-39,30,11,'#ffe8a9',5);
            rect(-35,4,70,283,'#eda147',3);
          });
        }
        rect(-315,-215,630,447,grad(-320,-220,252,216,'#ffe3ae','#f28e27','#9c3d1a'),30);
        for(let i=0;i<5;i++)rect(-292+i*4,-191+12*i,584-8*i,354,i%2?'#bd6932':'#ffeed9',12);
        rect(-318,-123,636,396,grad(-318,-126,232,236,'#ffe2a0','#e48528','#aa3d0d','#ffbe68'),25);
        rect(-303,-107,606,363,grad(-172,-90,232,236,'#fff3c8','#ffd290','#fcad49'),14);
        for(let k=-3;k<=3;k++)rect(-61+k*15,194,8,27,'#9b471e',2);
        rect(32,201,185,11,'#9b471e',4)
      }else if(id==='dnc'){
        const ratio=.955;
        const arc=(v,w,col)=>{c.beginPath();c.arc(0,0,280,-tau/4,tau*(v-.25));stroke(col,w)};
        ellipse(0,0,280,280,grad(0,-285,165,275,'#004d4f','#011a27'));
        arc(1,49,'#094548');
        arc(ratio,47,grad(-120,-247,185,257,'#ebffb8','#4affc4','#32d7e2'));
        const angle=tau*(ratio-.25);
        glow(cos(angle)*280,sin(angle)*280,28,'#b3ffd758');
        ellipse(cos(angle)*280,sin(angle)*280,14,14,'#fffbd2');
        // Move a separate timepiece. Coverage never sweeps past its measured stop.
        if(variant!=='square')shift(-727,-211,()=>{
          ellipse(0,0,68,68,'#013a40','#90fdd6',5);
          for(let j=0;j<12;j++){
            const a=j*tau/12;
            ellipse(53*cos(a),53*sin(a),3,3,'#a5fff1')
          }
          c.lineCap='round';c.rotate((ease(s)-1)*tau/6);
          path('M0 0L26 -15',null,'#ffeca9',8);
          c.rotate((ease(s)-1)*tau*.72);
          path('M0 0V-42',null,'#dbfff3',6);
          ellipse(0,0,6,6,'#fafce9')
        })
      }else if(id==='dashboard'){
        // Seven equal tabs, without example performance values.
        if(variant==='square')c.scale(.67,.84);
        // One embossed tab per team. A common spine ties the row to its label.
        path('M-441 -121H441M0 -171V-121',null,'#86d6fc',5);
        for(let i=0;i<7;i++){
          const center=(i-3)*147,top=-70+55*(1-ease((s-.058*i)/.48));
          rect(center-2,-120,4,110,'#afe4ff');ellipse(center,-121,6,6,'#dcfaff');
          shift(center,top,()=>{
            const rim=grad(-60,0,65,185,'#e7ffff','#2a77ec','#1738ac','#affdff');
            rect(-65,0,130,172,rim,20);
            rect(-61,4,122,163,grad(0,0,25,154,'#56b1fa','#164aca','#0d1460'),17);
            rect(-25,15,50,5,'#bfefff',3);
            for(const k of [-1,1,0])shift(29*k,95+(k===0?-3:7),()=>{
              c.scale(k?.7:1,k?.7:1);
              ellipse(0,-13,22,22,'#1746ac');ellipse(0,-13,17,17,k?'#93d1fc':'#fcfff6');
              path('M-27 31Q-26 9 0 9T27 31V36H-27Z',k?'#93d1fc':'#ecfffd','#1c46af',3)
            })
          })
        }
        rect(-503,172,1006,2,'#b0d9ff6e');rect(123,219,2,68,'#b0d9ff91');
      }else if(id==='migration'){
        // Six equally weighted wave markers. No progress states.
        if(variant==='square'){c.scale(.68,.92);c.translate(0,-50)}
        for(let i=0;i<6;i++){
          const x=170*i-425,y=53;
          shift(x,y,()=>{
            const rim=grad(-52,-122,62,112,'#ffe1ab','#ff8a44','#fff4c6','#ffac62');
            for(let j=11;j>=0;j--){
              const leaf='M-68 -62Q-4 -33 54 -134V94Q-2 180 -68 135Z';
              shift(j,2*j,()=>path(leaf,j?'#92310c':grad(-75,-95,48,102,'#fffaca','#f58629','#912b08','#f9ab55'),j%3?'#ff832736':rim,j?2:5))
            }
            for(let k=0;k<26;k++){
              c.beginPath();c.moveTo(-64,-58+k*7.36);c.quadraticCurveTo(0,-30+k*7.7,50,-118+k*8.2);
              stroke('#ffeb9b54',1.6)
            }
            const focus=Math.max(0,1-Math.abs(s*7-1-i));
            if(focus){
              c.globalAlpha=focus*.86;
              path('M-68 -62Q-4 -33 54 -134V94Q-2 180 -68 135Z',grad(-72,0,75,0,'#fff6ac20','#fff8bcbd','#fff4ab30'),'#fff6bc',6);
              glow(0,-41,170,'#ffe18391')
            }
          })
        }
      }else if(id==='mcp'){
        // A lens over a field of records. The field is illustrative and
        // carries no individual company values or invented query trend.
        c.rotate(-.105);
        const mx=-108+56*ease(s),my=-143+114*ease(s);
        const ledger=()=>{
          rect(-237,-266,443,498,grad(0,-261,73,235,'#e2d6ff','#b190fa','#7155c1'),24);
          rect(-215,-243,397,449,grad(0,-260,0,240,'#493487','#210f4e'),17);
          for(let j=0;j<11;j++){
            const y=-202+j*37;
            rect(-183,y,12,12,flake,4);
            rect(-147,y,162,11,'#e8dbffaf',4);
            rect(46,y,97,11,'#b28aff',4)
          }
        };
        for(let j=18;j>0;j--)rect(-237+j*1.6,-266+j*2,443,498,grad(-190,-250,234,195,flake,'#6a38ac','#d4b8ff','#2c166d'),25);
        ledger();
        shift(mx,my,()=>{
          c.save();c.rotate(-.64);
          rect(-25,155,50,260,grad(-26,0,26,0,'#4527a3','#fefcff','#ad8add','#4216a4'),24);
          c.restore();
          ellipse(0,0,179,179,dark,grad(-130,-154,128,123,'#faffff','#5b00db','#c9b6ff','#ffffff'),32);
          c.save();c.beginPath();c.arc(0,0,162,0,tau);c.clip();
          rect(-170,-170,340,340,grad(-60,-156,86,143,'#5939a3','#220d47'));
          const focus=ease((s-.18)/.68);
          c.save();c.scale(.7+.3*focus,.7+.3*focus);
          // The lens enlarges a record and the corresponding ledger entry.
          for(let j=-2;j<=2;j++){
            const y=j*65;
            if(j===0)rect(-151,y-25,302,51,'#a4ffecc7',9);
            rect(-129,y-9,18,18,j?flake:'#163350',4);
            rect(-90,y-9,108,18,j?'#e6deffc7':'#163350',5);
            rect(52,y-9,75,18,j?'#a786e7':'#163350',5)
          }
          c.restore();
          c.restore();
          ellipse(0,0,159,159,grad(-41,-143,108,118,'#f1d8ff9e','#efe3ff03','#ffd6ff4c'),'#fcf9fe',4);
          c.beginPath();c.arc(0,0,137,-2.77,-1.84);stroke('#ffffffae',8)
        });
      }else if(id==='reviews'){
        const thumb=variant==='square';
        const hit=ease((s-.54)/.36);
        shift(thumb?0:-308,thumb?0:9,()=>{
          c.scale(thumb?1.27:1.05,thumb?1.27:1.05);
          rect(-211,-238,493,521,'#4e172474',22);
          rect(-239,-260,478,520,grad(-190,-282,210,262,'#fff8db','#ed9463','#ffc895'),29);
          rect(-219,-242,438,482,grad(0,-260,21,234,'#3e0d17','#842d21','#501222'),19);
          for(let j=0;j<3;j++)ellipse(-182+j*24,-207,7,7,'#fffdeb');
          rect(-189,-112,378,310,'#300c13',12);rect(-185,-105,370,301,'#fbd8b8',10);
          ellipse(0,10,89,89,grad(-91,-83,83,135,'#fff5cf','#faad6c','#ffcd99'));
          ellipse(0,-19,31,31,'#902e25');
          path('M-61 49Q-59 8 0 8Q59 8 61 49Q0 94 -61 49','#902e25')
        });
        const approach=ease((s-.06)/.62);
        shift((thumb?111:187)-(thumb?0:279)*(1-approach),171+65*(1-approach),()=>{
          if(hit>0&&hit<1)ellipse(0,0,105*hit,105*hit,null,'#fff6ce',13*(1-hit));
          c.rotate(-.34);c.scale(.32,.32);
          const pointer='M0 0L11 259L69 198L128 325L187 298L124 175L213 171Z';
          for(let j=12;j>0;j--)shift(j*.6,j,()=>path(pointer,'#bd470e','#681300',5));
          path(pointer,grad(0,0,123,296,'#fffaff','#ffe8b5','#ffae64'),'#fff',6)
        });
      }else if(id==='joyce'){
        c.scale(.625,.83);
        const spread=ease((s-.04)/.58);
        rect(-363,-312,726,617,grad(-120,-215,0,330,'#441009','#bc4612','#ffbb56'));
        ellipse(244,128,61,61,'#ffd977');glow(244,126,71,'#fff8c359');
        c.save();c.beginPath();c.rect(-360,-310,720,610);c.clip();
        for(let j=0;j<4;j++)shift(-434+j*222,224+j%2*41,()=>{
          path('M0 0L121 -110 242 0V150H0Z',grad(0,-69,0,126,'#ba3910','#481522'));
          path('M-4 0L121 -117 246 0',null,'#ffd478',9);
          rect(94,8,53,58,'#ffda79');rect(119,8,4,58,'#5b1e16');
        });
        c.restore();
        if(variant!=='square')rect(-359,-301,718,590,grad(0,-302,0,294,'#230708d9','#270a07e8','#1a070344'));
        for(const sign of [-1,1])shift(360*sign,-309,()=>{
          c.scale(sign,1);
          const dx=-360+517*spread,dy=-53*sin(spread*Math.PI/1.4);
          for(let k=0;k<3;k++){
            const lo=k/3,hi=(k+1)/3;
            c.beginPath();c.moveTo(0,lo*610);c.lineTo(dx,lo*610+dy*(1-lo*2));
            c.lineTo(dx,hi*610+dy*(1-hi*2));c.lineTo(0,hi*610);c.closePath();
            c.fillStyle=grad(-90,0,103,124,'#b84212','#ffaa47','#ffe5a3');c.fill();stroke('#fff0c4',13)
          }
          rect(dx-9,dy,18,610-dy*2,'#fff5d7');
          rect(-11,0,22,610,'#ffeab7')
        });
        rect(-374,-323,748,24,'#ffe9a7');rect(-401,292,802,27,'#fff6cc');
        star(-324,301,16);
      }
    });
    if(id==='rouge'){
      if(photo){
        c.imageSmoothingQuality='high';
        if(variant==='square'){
          c.drawImage(photo,650,70,482,482,440,0,760,760)
        }else if(variant==='booking'){
          rect(0,0,1200,760,'#f5efe7');
          c.drawImage(photo,1,185,552,193,0,148,745,261);
          c.drawImage(photo,25,497,250,80,28,466,467,149);
          c.save();c.beginPath();c.roundRect(785,65,370,630,[6,135,6,6]);c.clip();
          const height=570-20*Math.sin(e*Math.PI);
          c.drawImage(photo,654+(570-height)*.4,62+(570-height)*.42,height*370/630,height,785,65,370,630);c.restore()
        }else c.drawImage(photo,0,0,1190,744,0,0,1200,760)
      }
    }else if(!centered&&id!=='dnc')rect(0,0,650,760,grad(0,0,640,0,dark,dark+'e6',dark+'00'))
  }
  // Three shots from The Someday List, with the family at the center.
  function spot(){
    rect(0,0,1200,760,'#260f10');
    if(!photo)return;
    const square=variant==='square';
    const shots=square?[photo]:[photo.yard,photo,photo.letter];
    shots.forEach((a,i)=>{
      const w=square?760:i===1?440:368,x=square?440:[0,380,832][i];
      const scale=Math.max(w/a.width,760/a.height)*(1+.045*sin(Math.PI*e)**2);
      c.save();c.beginPath();c.rect(x,0,w,760);c.clip();
      c.drawImage(a,x+(w-scale*a.width)*.5,(760-scale*a.height)*(square?.36:.5),scale*a.width,scale*a.height);
      if(!square&&i!==1)rect(x,0,w,760,'#1d080824');
      c.restore()
    })
  }
  function ads(){
    if(!photo){sky();return}
    const open=ease((e-.22)/.18),settle=ease((e-.63)/.24);
    const split=1200*(1-open)+671*settle;
    c.imageSmoothingQuality='high';
    // After two full frames, bring the meeting room to the right.
    function frame(img,x,w,left,top,portion){
      const sw=img.width*portion,sh=sw*760/w;
      c.drawImage(img,(img.width-sw)*left,(img.height-sh)*top,sw,sh,x,0,w,760);
    }
    frame(photo,0,1200,.43,.95,.94);
    if(photo.room&&split<1200){
      c.save();c.beginPath();c.rect(split,0,1200,760);c.clip();
      frame(photo.room,671*settle,1200-529*settle,.086,1,.94-.537*settle);c.restore();
      if(split>0)rect(split-3,0,6,760,'#ffe1b5')
    }
    if(variant!=='square'){
      rect(0,0,790,760,grad(0,0,790,0,'#150803fa','#1c0b05df','#170802b8','#19090000'))
    }
  }
  // The second look on Home shows the scale of the later AI work.
  function distribution(){
    sky();
    glow(849,363,415,'#4caaff5e');
    // The 4,891 points form a single sheet. Their positions have no category meaning.
    // Begin and end at the still composition. Move every lead together.
    const phi=-.14+.95*sin(Math.PI*e)**2;
    c.save();c.translate(815,363);c.rotate(-.49);c.scale(.88,1.04);
    c.globalCompositeOperation='lighter';
    for(let i=0;i<4891;i++){
      const band=(Math.floor(i/73)-33)/33,k=(i*.61803398875)%1,a=k*tau;

      const v=a*2.0+phi+band*.87,z=.5+.5*sin(v);
      const r=201+band*76+sin(v)*36+cos(3*a+phi)*21;
      const x=r*cos(a),y=r*sin(a)*.75+band*64+cos(a*2+phi)*32;
      const size=(2.4+z*2.35+1.9*points[i]);
      c.globalAlpha=.44+z*.47;
      c.fillStyle=band>.77?'#baf8ff':z>.42?'#91bcff':'#455dff';
      c.fillRect(x-size/2,y-size/2,size,size)
    }
    c.restore()
  }
  c.save();c.beginPath();c.rect(0,0,1200,760);c.clip();
  ({digital:spot,'gtm-engine':engine,attribution,routing:variant==='later'?distribution:conversion,'direct-mail':stack,'mail-criteria':mail,vapi:voice,'data-reliability':lights,brickhouse:ads}[id]||edition)();
  c.restore()
 }
 window.PortfolioArt={draw,curves,coverageEnd}
})();
