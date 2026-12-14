// Each vertex follows a twisted loop. Its random offsets are stable across frames.
(()=>{
 const art=document.querySelector('.art'),canvas=art.querySelector('canvas'),control=art.querySelector('button');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let pause=false, visible=true, raf=0, elapsed=0, last=0, aim=0, tilt=0, render;
 // The linked results share the same particles. Let focus and hover preview
 // each result without moving the labels or requiring a pointer to read them.
 const weights=new Float32Array(3);
 let hovered=-1,focused=-1;
 document.querySelectorAll('.proof>a').forEach((link,i)=>{
   link.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=i;focused=-1}});
   link.addEventListener('pointerleave',()=>{hovered=-1});
   link.addEventListener('focus',()=>{if(link.matches(':focus-visible')){focused=i;hovered=-1}});
   link.addEventListener('blur',()=>{focused=-1})
 });
 function prepare(){
   const gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:false,antialias:false,powerPreference:'low-power',failIfMajorPerformanceCaveat:true});
   if(!gl)return;
   const prog=gl.createProgram();
   const add=(type,body)=>{
     const shader=gl.createShader(type);
     gl.shaderSource(shader,'#version 300 es\n'+body);
     gl.compileShader(shader);gl.attachShader(prog,shader);
   };
   add(gl.VERTEX_SHADER,`
    precision highp float;
    in vec4 sampleData;
    in vec3 jitter;
    uniform float time, angle, size, descent;
    uniform vec3 proof;
    out vec3 ink;
    void main(){
      float u=sampleData.y+time*.22;
      float t=sampleData.x+.032*sin(time*.55+u);
      float k=cos(u)*130.;
      float d=t*1.5+2.04+angle+.39*sin(time*.61);
      float x=(225.+k*cos(d)+28.*sin(2.*t))*cos(t);
      float y=(200.+k*cos(d))*sin(t)*.65+(92.*sin(t*2.+.5+.22*sin(time*.4))+k*sin(d)+sin(u)*40.)*.85;
      vec2 xy=vec2(402.+1.02*(x-.15*y),312.+.8*(y-.24*x))+jitter.xy;
      // As the index approaches, the loop unfolds into a set of stacked paper edges.
      float z=(floor(sampleData.y*3.8197186)+.5)/12.-1.;
      float f=t+.32*z+.05*sin(time);
      vec2 arc=vec2(cos(f),sin(f));
      vec2 corner=sign(arc)*pow(abs(arc),vec2(.42));
      vec2 edges=vec2(400.+228.*corner.x+54.*corner.y+z*63.,300.+corner.y*73.-corner.x*(38.-38.*z)+z*116.);
      xy=mix(xy,edges+jitter.xy,smoothstep(0.,1.,descent));
      ink=mix(vec3(.055,.11,.75),vec3(.16,.35,1.),sampleData.w);
      xy*=max(0.,1.-dot(proof,vec3(1.)));
      if(proof.x>0.){
        // Two columns on one baseline. Their heights have the ratio 7.6 to 11.3.
        float right=step(3.141593,sampleData.y);
        float row=fract(sampleData.y/3.141593);
        float h=mix(7.6,11.3,right)*32.;
        float a=t+.09*sin(time+row*3.);
        vec2 column=vec2(229.+right*342.+139.*cos(a),459.-h*min(1.,row*1.12)+43.*sin(a));
        xy+=proof.x*(column+jitter.xy);
      }
      if(proof.y>0.){
        float sheet=floor(sampleData.y*4.297184)/26.;
        // Intersect a ray with a rounded rectangle for evenly drawn bill edges.
        vec2 r=arc*arc;r*=r;r*=r;r*=r;
        vec2 paper=arc/pow(r.x+r.y,.0625);
        if(sampleData.w<.17){paper=arc*vec2(.275,.58);sheet=1.;}
        else if(sampleData.w<.24){paper*=.88;sheet=1.;}
        vec2 stack=vec2(400.+208.*paper.x+113.*paper.y,379.-191.*sheet-76.*paper.x+78.*paper.y);
        xy+=proof.y*(stack+jitter.xy);
        ink=mix(ink,vec3(0.,.27+.39*sampleData.w,.30+.22*sampleData.w),proof.y);
      }
      if(proof.z>0.){
        // Keep the boundary fixed as the particles circulate around the torus.
        float a=sampleData.x-1.5707963;
        float alt=step(6.2831853*.542,sampleData.x);
        float rad=179.+52.*cos(u)+alt*14.;
        xy+=proof.z*(vec2(400.,279.)+rad*vec2(cos(a),sin(a))+jitter.xy);
        vec3 tone=mix(vec3(0.,.30,.32),vec3(.16,.77,.63),.5+.5*sin(u));
        ink=mix(ink,mix(tone,vec3(.82,.35,.08),alt),proof.z);
      }
      gl_Position=vec4(xy/vec2(400.,-280.)+vec2(-1.,1.),0.,1.);
      gl_PointSize=max(1.,sampleData.z*size);
    }`);
   add(gl.FRAGMENT_SHADER,`precision mediump float;
    in vec3 ink;
    out vec4 color;
    void main(){
      float r=length(gl_PointCoord-.5);
      if(r>.56)discard;
      color=vec4(ink,1.-smoothstep(.29,.63,r));
    }`);
   gl.linkProgram(prog);
   if(!gl.getProgramParameter(prog,gl.LINK_STATUS))return;
   gl.useProgram(prog);
   const rows=168,cols=660,points=rows*cols;
   let seed=1923;
   const rng=()=>((seed=Math.imul(seed,16807)>>>0)/4294967296);
   const data=new Float32Array(points*7);
   for(let i=0;i<points;i++){
     const s=rng()**20*174+.75;
     data.set([((i%cols)+rng()*.68)/cols*Math.PI*2,Math.floor(i/cols)/rows*Math.PI*2,.78+rng()*1.5,rng(),(rng()-.5)*s,(rng()-.5)*s,0],i*7)
   }
   gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
   gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
   for(const [name,n,start] of [['sampleData',4,0],['jitter',3,4]]){
     const key=gl.getAttribLocation(prog,name);
     gl.enableVertexAttribArray(key);gl.vertexAttribPointer(key,n,gl.FLOAT,false,28,start*4)
   }
   const [time,angle,size,descent,proof]=['time','angle','size','descent','proof'].map(s=>gl.getUniformLocation(prog,s));
   gl.clearColor(0,0,0,0);
   gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
   // A phone needs fewer pixels for the same point density. Adjust only on
   // a drawn frame so a rotation cannot clear the reader’s paused image.
   const narrow=matchMedia('(max-width:740px)');
   return ()=>{
     const width=narrow.matches?1080:1600;
     if(canvas.width!==width){canvas.width=width;canvas.height=width*7/10}
     gl.viewport(0,0,canvas.width,canvas.height);
     gl.clear(gl.COLOR_BUFFER_BIT);
     gl.uniform1f(size,canvas.width/800);gl.uniform3fv(proof,weights);
     gl.uniform1f(descent,Math.min(1,Math.max(0,scrollY/Math.max(160,innerHeight*.29))));gl.uniform1f(time,elapsed);gl.uniform1f(angle,tilt);
     gl.drawArrays(gl.POINTS,0,points);
     art.classList.add('active');
   };
 }
 function frame(now){
   const delta=last?Math.min(40,now-last):0;last=now;
   elapsed+=delta*.001;tilt+=(aim-tilt)*Math.min(1,delta*.006);
   const at=hovered===-1?focused:hovered;
   // With the figures stacked on a phone, let the first comparison emerge on scroll.
   const reveal=innerWidth<=740&&at<0?Math.min(1,Math.max(0,scrollY/(innerHeight*.21))):0;
   for(let i=0;i<weights.length;i++){
     const target=at===i?1:i===0?reveal:0;
     weights[i]+=(target-weights[i])*(1-Math.exp(-delta*.009));
     if(Math.abs(target-weights[i])<.001)weights[i]=target
   }
   render();raf=requestAnimationFrame(frame);
 }
 function sync(){
   cancelAnimationFrame(raf);last=0;
   if(reduced.matches){control.hidden=true;art.classList.remove('active');return}
   if(!visible||document.hidden)return;
   if(!render)render=prepare();
   if(!render)return;
   control.hidden=false;
   if(!pause)raf=requestAnimationFrame(frame)
 }
 control.addEventListener('click',()=>{
   pause=!pause;control.setAttribute('aria-label',pause?'Play motion':'Pause motion');
   control.querySelector('path').setAttribute('d',pause?'M5 3L12 8L5 13Z':'M5 2v12M11 2v12');
   sync();
 });
 art.addEventListener('pointermove',e=>{
   if(e.pointerType==='mouse')aim=(e.clientX/innerWidth-.72)*2;
 });
 art.addEventListener('pointerleave',()=>aim=0);
 canvas.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(raf);art.classList.remove('active');control.hidden=true;render=null});
 document.addEventListener('visibilitychange',sync);
 reduced.addEventListener('change',sync);
 if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(art);
 else sync();
})();
