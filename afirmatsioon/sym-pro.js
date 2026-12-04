/* Floreo "pro" symbol: ported from the Ops/HELM canvas (operations/public/_helm.js). Wheel ring with knob pins, dashed arcs, gold double helix, Flower of Life. Light-background palette. */
(function(){"use strict";
var cv=document.getElementById("sympro");if(!cv)return;var ctx=cv.getContext("2d");
var dark=cv.getAttribute("data-theme")==="dark",reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,TAU=Math.PI*2,W=0,H=0;
function size(){var d=Math.min(window.devicePixelRatio||1,2),r=cv.getBoundingClientRect();W=r.width||140;H=r.height||140;cv.width=Math.round(W*d);cv.height=Math.round(H*d);ctx.setTransform(d,0,0,d,0,0)}
size();window.addEventListener("resize",size);
var PETAL=.165,flower=[],q,r;
for(q=-2;q<=2;q++)for(r=-2;r<=2;r++)if(Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r))<=2)flower.push([(q+r/2)*PETAL,r*(Math.sqrt(3)/2)*PETAL]);
var arcs=[{r:.86,len:4.2,speed:.12,dash:[6,8],c:"255,150,40"},{r:.92,len:2.1,speed:-.22,dash:[22,12],c:"0,190,175"},{r:.98,len:3.3,speed:.06,dash:[5,8],c:"140,100,240"}];
var t0=performance.now();
function frame(ts){
 var t=reduced?3:(ts-t0)/1000,S=Math.min(W,H)/2*.95,k=S/215,cx=W/2,cy=H/2;
 ctx.clearRect(0,0,W,H);ctx.lineCap="round";
 var wheel=t*.035+.2,rimR=S*.8,hubR=S*.6*1.08,rimW=S*.04;
 ctx.save();ctx.translate(cx,cy);ctx.rotate(wheel);
 for(var i=0;i<8;i++){var a=i*TAU/8;ctx.save();ctx.rotate(a);
  var g=ctx.createLinearGradient(0,-S*.012,0,S*.012);g.addColorStop(0,"#5A3417");g.addColorStop(.45,"#B9773D");g.addColorStop(.55,"#D69A5A");g.addColorStop(1,"#4A2A12");
  ctx.strokeStyle=g;ctx.lineWidth=S*.022;ctx.beginPath();ctx.moveTo(hubR,0);ctx.lineTo(rimR+S*.085,0);ctx.stroke();
  var kx=rimR+S*.12,kg=ctx.createRadialGradient(kx-S*.01,-S*.012,1,kx,0,S*.04);kg.addColorStop(0,"#E7B072");kg.addColorStop(.5,"#A9692F");kg.addColorStop(1,"#4A2A12");
  ctx.fillStyle=kg;ctx.beginPath();ctx.ellipse(kx,0,S*.042,S*.026,0,0,TAU);ctx.fill();ctx.restore()}
 var gr=ctx.createConicGradient?ctx.createConicGradient(0,0,0):null;if(gr)for(i=0;i<=16;i++)gr.addColorStop(i/16,i%2?"#8E5426":"#B97A3E");
 ctx.strokeStyle=gr||"#9C5F2C";ctx.lineWidth=rimW;ctx.beginPath();ctx.arc(0,0,rimR,0,TAU);ctx.stroke();
 ctx.strokeStyle="rgba(255,220,170,.5)";ctx.lineWidth=Math.max(.5,S*.006);ctx.beginPath();ctx.arc(0,0,rimR-rimW*.25,0,TAU);ctx.stroke();
 ctx.strokeStyle="rgba(214,170,90,.9)";ctx.lineWidth=Math.max(.6,S*.008);ctx.beginPath();ctx.arc(0,0,rimR+rimW*.5,0,TAU);ctx.stroke();ctx.beginPath();ctx.arc(0,0,rimR-rimW*.5,0,TAU);ctx.stroke();
 ctx.restore();
 arcs.forEach(function(ar){var st=t*ar.speed;ctx.setLineDash(ar.dash.map(function(v){return v*k}));ctx.strokeStyle="rgba("+ar.c+",.95)";ctx.lineWidth=Math.max(1.4,4.2*k);ctx.beginPath();ctx.arc(cx,cy,S*ar.r,st,st+ar.len);ctx.stroke();ctx.setLineDash([]);ctx.strokeStyle="rgba("+ar.c+",1)";ctx.lineWidth=Math.max(2,6*k);ctx.beginPath();ctx.arc(cx,cy,S*ar.r,st+ar.len-.05,st+ar.len);ctx.stroke()});
 /* flower of life */
 ctx.save();ctx.translate(cx,cy);ctx.rotate(t*.02);ctx.strokeStyle=dark?"rgba(150,235,255,.85)":"rgba(0,160,185,.85)";ctx.lineWidth=Math.max(.8,1.9*k);
 flower.forEach(function(p){ctx.beginPath();ctx.arc(p[0]*S,p[1]*S,PETAL*S,0,TAU);ctx.stroke()});
 var ph=Math.sin(t*.35),base=PETAL*3*S,gap=base*.045,grey=dark?[176,182,194]:[150,156,170],och=[205,70,44],f=.5+.5*ph;
 function mx(a,b,f){return a.map(function(v,j){return Math.round(v+(b[j]-v)*f)}).join(",")}
 [[base+gap*ph,mx(grey,och,f)],[base-gap*ph,mx(och,grey,f)]].forEach(function(o){ctx.strokeStyle="rgba("+o[1]+",.95)";ctx.lineWidth=Math.max(1,3.4*k);ctx.beginPath();ctx.arc(0,0,o[0],0,TAU);ctx.stroke()});
 ctx.restore();
 /* gold double helix */
 var L=.82*S,A=.105*S,N=12,twist=t*.45,steps=160;
 function st(kk,y){var v=y/L,th=(v+1)/2*N*Math.PI+twist+kk*Math.PI,tp=1-Math.pow(Math.abs(v),6)*.85;return{x:cx+Math.sin(th)*A*tp,y:cy+y,z:Math.cos(th)}}
 var segs=[],kk,a0,b0,y0,y1;
 for(kk=0;kk<2;kk++)for(i=0;i<steps;i++){y0=-L+2*L*i/steps;y1=-L+2*L*(i+1)/steps;a0=st(kk,y0);b0=st(kk,y1);segs.push({a:a0,b:b0,z:(a0.z+b0.z)/2,rung:false})}
 for(i=0;i<=N*4;i++){var y=-L+2*L*(i+.5)/(N*4+1);a0=st(0,y);b0=st(1,y);if(Math.abs(a0.x-b0.x)>A*.35)segs.push({a:a0,b:b0,z:-.2,rung:true})}
 segs.sort(function(p,q){return p.z-q.z});
 segs.forEach(function(s){var d=(s.z+1)/2;if(s.rung){ctx.strokeStyle="rgba(150,110,40,.35)";ctx.lineWidth=Math.max(.5,k)}else{ctx.strokeStyle="rgba(235,"+Math.round(150+d*40)+","+Math.round(30+d*50)+","+(.35+d*.65)+")";ctx.lineWidth=Math.max(.7,(1.2+d*2.4)*k)}ctx.beginPath();ctx.moveTo(s.a.x,s.a.y);ctx.lineTo(s.b.x,s.b.y);ctx.stroke()});
 if(!reduced)requestAnimationFrame(frame)}
requestAnimationFrame(frame);
})();
