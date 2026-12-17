// Contour lines meet at a survey point. Keep the drawing in the hero only.
(()=>{
 const el=document.getElementById('terrain'),g=el.getContext('2d');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let w,h,active=false,t=0,request=0,last=0,look=0,target=0;
 const ridge=(x,p,s)=>Math.exp(-Math.pow((x-p)/s,2));
 function draw(){
   g.clearRect(0,0,w,h);
   const mobile=innerWidth<=740,W=mobile?w:w*(w<1000?.53:.65),H=mobile?h*.90:h*.84;
   const ox=w-W,oy=mobile?h*.99:h*.98;
   g.save();g.translate(ox,oy);
   const fade=g.createLinearGradient(0,0,W,0);
   fade.addColorStop(0,'#e8e6d000');fade.addColorStop(.22,'#e8e6d022');fade.addColorStop(.73,'#ddd9caa4');fade.addColorStop(1,'#e8e6d044');
   let seed=276;const random=()=>{seed=seed*16807%2147483647;return seed/2147483647};
   for(let i=0;i<300;i++){
     const x=random(),y=random(),r=random();
     if(x<.22&&!mobile)continue;
     g.fillStyle='rgba(242,236,219,'+(.12+r*.46)+')';g.beginPath();
     g.arc(x*W,-y*H,r*r*.85+.18,0,Math.PI*2);g.fill();
   }
   const rows=mobile?37:67,N=Math.round(W/2.8);
   let cx=0,cy=0;
   for(let j=0;j<rows;j++){
     const z=j/rows;
     const center=.67+z*.13+.014*look;
     const yAt=x=>{
       const u=x+.03*Math.sin(z*4+t*.5)*z;
       const rock=.31*ridge(u,.395-.09*z,.085)+.15*ridge(u,.33,.028)+.23*ridge(u,.527,.044)+.21*ridge(u,.60,.1)
        +.51*ridge(u,center,.042+.032*z)+.22*ridge(u,center+.052,.057)+.22*ridge(u,.786,.052)
        +.36*ridge(u,.906+.1*z,.081)+.10*ridge(u,.854,.018)+.29*ridge(u,1,.045);
       const grit=.013*Math.sin(u*169+z*8)+.008*Math.sin(u*99-z*5)+.004*Math.sin(u*425);
       const wave=.13*Math.sin(12*x-z*5+t*.32)+.042*Math.sin(x*26+z*8);
       return -H*((1-z)*(.174+rock+grit)+Math.sin(z*Math.PI)*(wave+.045));
     };
     g.beginPath();g.moveTo(0,yAt(0));
     for(let i=1;i<=N;i++)g.lineTo(i*W/N,yAt(i/N));
     g.lineWidth=j===0?1.25:j%8===0?1:.72;
     g.strokeStyle=fade;g.globalAlpha=(1-z*.8)*(j===0?1:.84);g.stroke();
     if(!j){cx=center*W;cy=yAt(center)}
   }
   g.globalAlpha=1;
   g.beginPath();g.arc(cx,cy,4.4,0,Math.PI*2);g.fillStyle='#ff5927';g.fill();
   for(let k=0;k<2;k++){
     const a=(t*.28+k/2)%1;
     g.beginPath();g.arc(cx,cy,7+28*a,0,Math.PI*2);
     g.strokeStyle='rgba(255,94,36,'+(1-a)*.77+')';g.lineWidth=1;g.stroke();
   }
   g.restore();
 }
 function tick(now){
   request=0;if(!active||reduced.matches||document.hidden)return;
   if(now-last>50){t+=Math.min(.12,(now-last)/1000);last=now;look+=(target-look)*.13;draw()}
   request=requestAnimationFrame(tick);
 }
 function wake(){if(!request)request=requestAnimationFrame(tick)}
 new ResizeObserver(()=>{
   const scale=Math.min(devicePixelRatio,1.8);w=el.clientWidth;h=el.clientHeight;
   el.width=w*scale;el.height=h*scale;g.setTransform(scale,0,0,scale,0,0);draw();
 }).observe(el);
 new IntersectionObserver(([entry])=>{active=entry.isIntersecting;wake()}).observe(el);
 el.parentNode.onpointermove=e=>{if(e.pointerType==='mouse')target=e.clientX/w*2-1};
 el.parentNode.onpointerleave=()=>target=0;
 reduced.onchange=wake;
 document.addEventListener('visibilitychange',wake);
})();
