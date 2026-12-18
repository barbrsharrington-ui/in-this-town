import * as T from 'three';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
export {T};
T.ShaderChunk.opaque_fragment=`#if defined(STANDARD)
{float fr=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=diffuseColor.rgb*fr*.34+vec3(1.,.97,.92)*fr*.045;}
#endif
`+T.ShaderChunk.opaque_fragment;
let sd=7; export const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647}; export const seed=s=>{sd=s};
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
export const tex=(w,h,f,rx=1,ry=1)=>{const t=new T.CanvasTexture(cv(w,h,f));t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t};
const jit=(hex,a)=>{const c=new T.Color(hex),k=1+(rnd()-.5)*a;return `rgb(${[c.r,c.g,c.b].map(v=>Math.min(255,255*Math.pow(v,1/2.2)*k)|0)})`};
const noise=(g,w,h,n,a)=>{for(let i=0;i<n;i++){g.fillStyle=rnd()<.5?`rgba(0,0,0,${a})`:`rgba(255,255,255,${a})`;g.fillRect(rnd()*w,rnd()*h,1+rnd()*3,1+rnd()*3)}};
export const TX={
 paver:(rx,ry)=>tex(512,512,(g,w)=>{g.fillStyle='#8d7768';g.fillRect(0,0,w,w);const u=32;for(let y=-2;y<18;y++)for(let x=-2;x<18;x++){const k=((x-y)%4+4)%4;g.fillStyle=jit('#c9ad98',.16);if(k==0)g.fillRect(x*u+2,y*u+2,2*u-4,u-4);else if(k==3)g.fillRect(x*u+2,y*u+2,u-4,2*u-4)}noise(g,w,w,1500,.05)},rx,ry),
 brick:(c,rx,ry)=>tex(512,512,(g,w)=>{g.fillStyle='#e6d3ba';g.fillRect(0,0,w,w);for(let y=0;y<16;y++)for(let x=-1;x<8;x++){g.fillStyle=jit(c,.2);g.fillRect(x*64+(y%2)*32+2,y*32+2,60,28)}noise(g,w,w,1500,.05)},rx,ry),
 grass:(rx,ry)=>tex(512,512,(g,w)=>{g.fillStyle='#6fa63e';g.fillRect(0,0,w,w);for(let i=0;i<9000;i++){g.fillStyle=jit('#6fa63e',.35);g.fillRect(rnd()*w,rnd()*w,2,7)}},rx,ry),
 road:(rx,ry)=>tex(256,256,(g,w)=>{g.fillStyle='#56545c';g.fillRect(0,0,w,w);noise(g,w,w,5000,.06)},rx,ry),
 wood:(c,rx,ry)=>tex(512,512,(g,w)=>{for(let i=0;i<8;i++){g.fillStyle=jit(c,.16);g.fillRect(0,i*64,w,64);g.strokeStyle='rgba(60,25,5,.16)';for(let k=0;k<6;k++){const y=i*64+6+rnd()*52;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(150,y+6,350,y-6,512,y);g.stroke()}g.fillStyle='rgba(50,20,5,.55)';g.fillRect(0,i*64,w,2);g.fillRect((rnd()*7|0)*70,i*64,2,64)}},rx,ry),
 cloth:(c)=>tex(128,128,(g,w)=>{g.fillStyle=c;g.fillRect(0,0,w,w);for(let i=0;i<128;i+=3){g.fillStyle='rgba(0,0,0,.045)';g.fillRect(i,0,1,w);g.fillStyle='rgba(255,255,255,.045)';g.fillRect(0,i,w,1)}noise(g,w,w,500,.03)}),
 pat:(c,k,pc)=>tex(256,256,(g,w)=>{g.fillStyle=c;g.fillRect(0,0,w,w);g.fillStyle=pc;if(k=='stripes')for(let y=0;y<4;y++)g.fillRect(0,y*64,w,30);else if(k=='bars')for(let y=0;y<5;y++)g.fillRect(y*51,0,18,w);else if(k=='check'){g.globalAlpha=.5;for(let i=0;i<4;i++){g.fillRect(i*64,0,32,w);g.fillRect(0,i*64,w,32)}g.globalAlpha=1}else if(k=='dots')for(let y=0;y<5;y++)for(let x=0;x<5;x++){g.beginPath();g.arc(x*52+(y%2)*26+12,y*52+24,11,0,7);g.fill()}else if(k=='stars')for(let i=0;i<9;i++){const x=42+(i%3)*86,y=42+(i/3|0)*86;g.beginPath();for(let a=0;a<10;a++){const r=a%2?9:22,q=a*.628-1.57;g.lineTo(x+Math.cos(q)*r,y+Math.sin(q)*r)}g.fill()}noise(g,w,w,600,.03)}),
 siding:(c,rx,ry)=>tex(256,256,(g,w)=>{g.fillStyle=c;g.fillRect(0,0,w,w);for(let y=0;y<256;y+=32){g.fillStyle='rgba(0,0,0,.17)';g.fillRect(0,y,w,3);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,y+3,w,3)}},rx,ry),
 shingle:(c,rx,ry)=>tex(256,256,(g,w)=>{g.fillStyle=c;g.fillRect(0,0,w,w);for(let y=0;y<8;y++)for(let x=-1;x<8;x++){g.fillStyle=jit(c,.22);g.fillRect(x*32+(y%2)*16+1,y*32+2,30,30)}},rx,ry)};
const L=(o)=>new T.MeshStandardMaterial({roughness:.68,metalness:0,envMapIntensity:.55,...o}); const cache={};
export const M=c=>c.isMaterial?c:(cache[c]??=L({color:c}));
export const mat=map=>L({map});
export const box=(p,w,h,d,m,x=0,y=0,z=0,r=0)=>{const g=r?new RoundedBoxGeometry(w,h,d,4,r):new T.BoxGeometry(w,h,d);const o=new T.Mesh(g,M(m));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
export const cyl=(p,a,b,h,m,x=0,y=0,z=0,s=20)=>{const o=new T.Mesh(new T.CylinderGeometry(a,b,h,s),M(m));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
export const sph=(p,r,m,x=0,y=0,z=0)=>{const o=new T.Mesh(new T.SphereGeometry(r,22,16),M(m));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
export const grp=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
export const sign=(p,txt,w,h,bg,fg,x,y,z,font='800 110px Montserrat')=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),L({map:tex(1024,Math.round(1024*h/w),(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.fillStyle=fg;g.font=font;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,W/2,H/2+6)})}));o.position.set(x,y,z);p.add(o);return o};
// ---------- characters
const FACE={};
// LIPS is filled by stage.js: k = how open the speaker's mouth is right now (0..3), from the real voice track
export const LIPS={on:false,k:0};
// kinds: smile flat sad worry shock talk grin laugh angry cry sus sleepy smug wow | o0 o1 o2 o3 (lip sync). brow: flat sad mad up. gx,gy: gaze -1..1
export function drawFace(kind,brow='flat',blink=0,gx=0,gy=0,st={}){const eye=st.eye||'#221613',k=[kind,brow,blink,gx,gy,eye,st.lash,st.blush,st.freck,st.patch,st.iris,st.b3].join();return FACE[k]??=new T.MeshBasicMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,map:tex(512,512,g=>{g.scale(2,2);const K='#221613';g.strokeStyle=g.fillStyle=K;g.lineCap='round';g.lineJoin='round';g.lineWidth=11;
 if(st.blush!==0){const c=st.blush||'rgba(240,110,100,.26)';for(const s of[-1,1]){const x=128+s*74,r=g.createRadialGradient(x,146,2,x,146,24);r.addColorStop(0,c);r.addColorStop(1,'rgba(240,110,100,0)');g.fillStyle=r;g.fillRect(x-26,120,52,52)}}
 if(st.freck){g.fillStyle='rgba(150,80,40,.6)';for(const s of[-1,1])for(const[x,y]of[[58,138],[70,146],[82,138]]){g.beginPath();g.arc(128+s*x,y,3.2,0,7);g.fill()}}
 const ox=gx*8,oy=gy*7;g.fillStyle=K;
 for(const s of[-1,1]){const x=128+s*46;if(st.patch&&s==1){g.beginPath();g.ellipse(x,108,30,30,0,0,7);g.fill();g.lineWidth=8;g.beginPath();g.moveTo(x-20,86);g.lineTo(30,30);g.moveTo(x+22,86);g.lineTo(240,62);g.stroke();continue}
  g.lineWidth=11;
  const big=kind=='shock'||kind=='wow',rx=big?32:27,ry=big?39:33,yy=106;
  if(kind=='laugh'){g.lineWidth=12;g.beginPath();g.moveTo(x-22,116);g.quadraticCurveTo(x,74,x+22,116);g.stroke()}
  else if(blink){g.beginPath();g.moveTo(x-22,112);g.quadraticCurveTo(x,126,x+22,112);g.stroke()}
  else{g.save();g.beginPath();g.ellipse(x,yy,rx,ry,0,0,7);g.fillStyle='#fff';g.fill();g.clip();let sh=g.createLinearGradient(0,yy-ry,0,yy);sh.addColorStop(0,'rgba(90,70,110,.42)');sh.addColorStop(1,'rgba(90,70,110,0)');g.fillStyle=sh;g.fillRect(x-40,yy-ry,80,ry);
   const ix=x+ox*1.35-s*3,iy=yy+3+oy*1.5,ir=kind=='wow'?22:big?13:19;const ig=g.createRadialGradient(ix,iy+ir*.4,ir*.1,ix,iy,ir);ig.addColorStop(0,st.iris||'#8a5326');ig.addColorStop(.75,st.iris2||'#4a2813');ig.addColorStop(1,'#1d0f0a');g.fillStyle=ig;g.beginPath();g.ellipse(ix,iy,ir,ir*1.12,0,0,7);g.fill();g.fillStyle='#120a08';g.beginPath();g.ellipse(ix,iy,ir*.52,ir*.6,0,0,7);g.fill();
   g.fillStyle='#fff';g.beginPath();g.ellipse(ix+ir*.38,iy-ir*.45,ir*.34,ir*.4,0,0,7);g.fill();g.globalAlpha=.75;g.beginPath();g.arc(ix-ir*.4,iy+ir*.5,ir*.17,0,7);g.fill();g.restore();
   g.lineWidth=5;g.strokeStyle=K;g.beginPath();g.ellipse(x,yy,rx,ry,0,0,7);g.stroke();g.lineWidth=10;g.beginPath();g.ellipse(x,yy,rx,ry,0,Math.PI*1.12,Math.PI*1.88);g.stroke()}
  if(['sus','sleepy','smug'].includes(kind)&&!blink){const ly=kind=='sleepy'?108:kind=='smug'?96:99;g.globalCompositeOperation='destination-out';g.fillStyle='#000';g.fillRect(x-40,56,80,ly-56);g.globalCompositeOperation='source-over';g.lineWidth=10;g.strokeStyle=K;g.beginPath();g.moveTo(x-26,ly);g.quadraticCurveTo(x,ly-5,x+26,ly);g.stroke()}
  if(st.lash&&kind!='laugh'){g.lineWidth=6;g.strokeStyle=K;for(const q of[0,1]){g.beginPath();g.moveTo(x+s*(20+q*5),86+q*11);g.lineTo(x+s*(33+q*5),76+q*11);g.stroke()}}
  if(kind=='cry'){g.fillStyle='#7cc9f5';g.beginPath();g.roundRect(x-8,136,16,50,8);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(x-3,150,2.5,8,0,0,7);g.fill()}
  g.fillStyle=g.strokeStyle=K;g.lineWidth=10;const b={flat:[0,0],sad:[-11,7],mad:[9,-9],up:[-14,-14]}[kind=='angry'?'mad':brow];if(!st.b3){g.beginPath();g.moveTo(x-s*18,64+b[0]);g.quadraticCurveTo(x,58+(b[0]+b[1])/2,x+s*18,64+b[1]);g.stroke()}}
 g.strokeStyle=g.fillStyle=K;g.lineWidth=10;g.beginPath();const mouth=(w,h,y=180)=>{g.fillStyle='#5a1a1c';g.beginPath();g.ellipse(128,y,w,h,0,0,7);g.fill();if(h>11){g.save();g.clip();g.fillStyle='#fff';g.fillRect(128-w,y-h,w*2,h*.42);g.fillStyle='#e7777c';g.beginPath();g.ellipse(128,y+h*.75,w*.7,h*.5,0,0,7);g.fill();g.restore()}};
 if(kind=='smile'){g.arc(128,150,36,.35,Math.PI-.35);g.stroke()}
 else if(kind=='sad'||kind=='worry'||kind=='cry'){g.arc(128,206,32,Math.PI+.5,-.5);g.stroke()}
 else if(kind=='flat'||kind=='sus'||kind=='sleepy'||kind=='o0'){g.moveTo(106,180);g.lineTo(150,180);g.stroke()}
 else if(kind=='smug'){g.moveTo(100,178);g.quadraticCurveTo(140,192,160,166);g.stroke()}
 else if(kind=='shock'||kind=='wow')mouth(18,26,192);
 else if(kind=='talk'||kind=='o2')mouth(26,18);else if(kind=='o1')mouth(20,9);else if(kind=='o3')mouth(27,28,184);
 else if(kind=='angry'){g.fillStyle='#fff';g.beginPath();g.roundRect(94,164,68,28,10);g.fill();g.lineWidth=7;g.stroke();g.lineWidth=4;for(const x of[111,128,145]){g.beginPath();g.moveTo(x,164);g.lineTo(x,192);g.stroke()}}
 else if(kind=='grin'||kind=='laugh'){g.fillStyle='#5a1a1c';g.beginPath();g.moveTo(88,160);g.lineTo(168,160);g.arc(128,160,40,0,Math.PI);g.closePath();g.fill();g.save();g.clip();g.fillStyle='#fff';g.fillRect(80,155,100,19);g.fillStyle='#e7777c';g.beginPath();g.ellipse(128,198,24,14,0,0,7);g.fill();g.restore();g.lineWidth=7;g.stroke()}})})}
const HAIR={
 messy(h,c){box(h,1.42,.5,1.4,c,0,.62,-.04,.2);for(const[x,y,z,r]of[[-.5,.72,.5,.3],[-.1,.8,.55,-.25],[.35,.76,.5,.35],[.6,.6,.1,-.3],[-.62,.6,0,.3],[0,.95,0,.2],[.3,.92,-.3,-.4],[-.35,.92,-.2,.5]]){const b=box(h,.5,.42,.5,c,x,y,z,.12);b.rotation.set(r,r*2,r)}box(h,1.4,.8,.35,c,0,.3,-.55,.15)},
 short(h,c){box(h,1.46,.5,1.4,c,0,.64,-.04,.24);box(h,1.44,.9,.42,c,0,.22,-.5,.2);for(const s of[-1,1])box(h,.18,.5,.6,c,s*.67,.34,-.12,.08);for(const[x,y,z,r,w]of[[-.42,.68,.6,.25,.5],[0,.74,.64,-.05,.52],[.4,.7,.6,-.35,.5],[.12,.95,.2,.3,.7],[-.3,.93,-.15,-.2,.7]]){const b=box(h,w,.3,.36,c,x,y,z,.14);b.rotation.z=r}},
 long(h,c){box(h,1.48,.5,1.46,c,0,.62,-.02,.22);box(h,1.48,1.9,.45,c,0,-.25,-.55,.2);for(const s of[-1,1])box(h,.28,1.5,.7,c,s*.68,-.1,-.2,.12);const b=box(h,1,.34,.3,c,-.18,.6,.6,.14);b.rotation.z=.15},
 bun(h,c){HAIR.short(h,c);sph(h,.45,c,0,1.15,-.25);for(const s of[-1,1])box(h,.22,.9,.5,c,s*.68,.2,0,.1)},
 pony(h,c){HAIR.short(h,c);const b=box(h,.45,1.4,.45,c,0,.05,-1,.2);b.rotation.x=.35;box(h,.3,.3,.3,'#e84a5f',0,.65,-.85,.1)},
 afro(h,c){const m=sph(h,1.12,c,0,.62,-.42);m.scale.set(1,.86,.8);for(let i=0;i<16;i++){const a=i*2.4,y=.2+rnd()*1.1,r=1.05*Math.sqrt(Math.max(.1,1-Math.pow((y-.5)/1.1,2)));const z=Math.sin(a)*r*.85-.18;if(z>.1&&y<.8)continue;sph(h,.34,c,Math.cos(a)*r,y,z)}},
 spiky(h,c){box(h,1.4,.4,1.36,c,0,.6,-.03,.16);for(let i=0;i<11;i++){const x=-.55+(i%4)*.37,z=.45-(i/4|0)*.48,k=cyl(h,0,.27,.85,c,x,1.02,z,7);k.rotation.set(-.35-z*.2,0,-x*.75)}box(h,1.4,.7,.35,c,0,.3,-.55,.15)},
 mohawk(h,c){for(let i=0;i<6;i++){const k=box(h,.26,.95,.4,c,0,1-Math.abs(i-2)*.09,.5-i*.26,.1);k.rotation.x=-.25-i*.12}},
 bob(h,c){box(h,1.5,.5,1.48,c,0,.62,-.02,.24);box(h,1.5,1.15,.5,c,0,.05,-.52,.2);for(const s of[-1,1])box(h,.3,1.15,.95,c,s*.7,.05,-.1,.13);box(h,1.22,.32,.22,c,0,.52,.6,.1)},
 braids(h,c){HAIR.short(h,c);for(const s of[-1,1]){for(let i=0;i<4;i++)sph(h,.24-i*.02,c,s*.82,.05-i*.34,-.05);box(h,.2,.16,.2,'#ffd34d',s*.82,-1.2,-.05,.05)}},
 curly(h,c){for(let i=0;i<26;i++){const a=i*2.4,t=i/26,y=.95-t*.95,r=.38+t*.5;const z=Math.sin(a)*r-.1;if(z>.4&&y<.62)continue;sph(h,.3,c,Math.cos(a)*r,y,z)}},
 chunk(h,c){const m=new T.MeshStandardMaterial({color:c.isMaterial?c.color:c,roughness:.3,envMapIntensity:1.1});const d=new T.Mesh(new T.SphereGeometry(.86,26,16,0,7,0,1.75),m);d.position.set(0,.2,-.1);d.scale.set(1,.92,.98);d.castShadow=true;h.add(d);const t=(x,y,z,rx,rz,s=1)=>{const k=new T.Mesh(new T.ConeGeometry(.24*s,.8*s,10),m);k.position.set(x,y,z);k.rotation.set(rx,0,rz);k.castShadow=true;h.add(k)};for(const[x,r]of[[-.5,.35],[-.2,.1],[.12,-.15],[.44,-.4]])t(x,.5,.66,2.75,r,.85);for(let i=0;i<9;i++){const a=i*.7;t(Math.cos(a)*.42,1.02+(i%2)*.1,Math.sin(a)*.4-.12,Math.sin(a)*.6-.1,-Math.cos(a)*.65,1)}t(0,1.15,-.1,-.2,.1,1.15);for(const s of[-1,1])box(h,.2,.75,.55,m,s*.7,.12,-.18,.1)},
 none(){},
 sides(h,c){box(h,1.48,1.3,.45,c,0,-.05,-.52,.2);for(const s of[-1,1])box(h,.26,1.1,.8,c,s*.7,-.05,-.15,.12)},
 sidebraids(h,c){HAIR.sides(h,c);for(const s of[-1,1]){for(let i=0;i<4;i++)sph(h,.24-i*.02,c,s*.86,-.2-i*.34,.1);box(h,.2,.16,.2,'#ffd34d',s*.86,-1.45,.1,.05)}},
 bald(h,c){for(const s of[-1,1])box(h,.2,.5,.9,c,s*.65,.15,-.15,.08);box(h,1.3,.5,.25,c,0,.15,-.6,.1)}};
const metal=c=>new T.MeshStandardMaterial({color:c,roughness:.28,metalness:.75,envMapIntensity:1.3});
// hats and gear. o.hat: top party cap beanie crown wizard chef pirate helmet(knight) space ninja hood viking headset; o.gear: [backpack apron armor beard scarf belt robe quiver]
function gear(o,h,b,root){const c=o.hc||'#d8433b';switch(o.hat){
 case'cap':{const d=sph(h,.9,c,0,.46,-.06);d.scale.set(1,.78,1);box(h,1.25,.1,.8,c,0,.5,.95,.05);sph(h,.1,c,0,1.17,-.04);break}
 case'beanie':{const d=sph(h,.84,c,0,.72,-.14);d.scale.y=.85;const t=new T.Mesh(new T.TorusGeometry(.74,.15,12,30),M(o.hc2||'#fff'));t.rotation.x=1.5708-.1;t.position.set(0,.66,-.13);t.scale.set(1,1,1.1);t.castShadow=true;h.add(t);const pm=sph(h,.24,o.hc2||'#fff',0,1.5,-.14);for(let i=0;i<10;i++)sph(h,.09,o.hc2||'#fff',Math.cos(i*2.4)*.2,1.5+Math.cos(i*1.7)*.16,-.14+Math.sin(i*2.4)*.2);break}
 case'crown':{const g=metal('#ffc93c');cyl(h,.74,.68,.42,g,0,.85,0,24);for(let i=0;i<7;i++){const a=i*.8976;cyl(h,0,.17,.42,g,Math.cos(a)*.66,1.22,Math.sin(a)*.66,5);sph(h,.09,['#e84a5f','#54c6eb'][i%2],Math.cos(a)*.72,.86,Math.sin(a)*.72)}break}
 case'wizard':{cyl(h,1.25,1.3,.1,c,0,.66,0,30);const k=cyl(h,.12,.78,1.7,c,0,1.5,-.05,20);k.rotation.x=-.1;const t=cyl(h,0,.13,.55,c,.12,2.5,-.2,10);t.rotation.z=-.8;cyl(h,.78,.8,.2,'#ffd34d',0,.82,0,24);break}
 case'chef':{cyl(h,.72,.7,.6,'#fff',0,.95,0,24);for(let i=0;i<7;i++)sph(h,.42,'#fff',Math.cos(i*.9)*.42,1.45,Math.sin(i*.9)*.42);sph(h,.5,'#fff',0,1.6,0);break}
 case'pirate':{const d=sph(h,.88,'#23212a',0,.58,-.04);d.scale.y=.7;for(const s of[-1,1]){const q=box(h,1.15,.75,.16,'#23212a',s*.5,.95,.62,.07);q.rotation.z=-s*.35;q.rotation.y=s*.25}box(h,.3,.3,.06,'#fff',0,.98,.78,.12);break}
 case'helmet':{const g=metal('#b9c0cc');const d=new T.Mesh(new T.SphereGeometry(.98,26,14,0,7,0,1.45),g);d.position.set(0,.36,-.02);d.castShadow=true;h.add(d);cyl(h,1,1,.14,g,0,.42,-.02,26);box(h,1.62,1.1,1.1,g,0,-.1,-.36,.3);for(const q of[-1,1])box(h,.2,.95,1,g,q*.76,-.15,.1,.08);box(h,.24,.5,1.5,c,0,1.25,-.05,.12);break}
 case'viking':{const g=metal('#9aa2ae');const d=new T.Mesh(new T.SphereGeometry(.97,26,14,0,7,0,1.5),g);d.position.set(0,.42,-.02);d.castShadow=true;h.add(d);cyl(h,1,1,.16,'#8a6a3a',0,.46,-.02,26);for(const s of[-1,1]){const a=cyl(h,.12,.24,.6,'#f3e6c4',s*1,.75,0,10);a.rotation.z=-s*1.1;const e=cyl(h,0,.13,.6,'#f3e6c4',s*1.32,1.15,0,10);e.rotation.z=-s*.1}break}
 case'space':{const m=new T.MeshStandardMaterial({color:'#bfe6ff',transparent:true,opacity:.22,roughness:.05,envMapIntensity:2,depthWrite:false});const d=sph(h,1.25,m,0,.12,0);d.castShadow=false;d.renderOrder=3;const t=new T.Mesh(new T.TorusGeometry(.95,.16,10,30),M('#f4f5f8'));t.rotation.x=Math.PI/2;t.position.y=-.72;h.add(t);break}
 case'ninja':{box(h,1.44,.62,1.38,c,0,.5,0,.22);box(h,1.44,.62,1.38,c,0,-.42,0,.22);box(h,1.46,.2,1.4,o.hc2||'#e0473c',0,.42,.01,.06);const k=box(h,.2,.8,.08,o.hc2||'#e0473c',.3,.1,-.85,.03);k.rotation.z=.4;break}
 case'hood':{box(h,1.62,1.1,1.2,c,0,.45,-.3,.35);box(h,1.6,1.2,.5,c,0,-.1,-.6,.2);for(const s of[-1,1])box(h,.22,1.5,1,c,s*.76,.0,-.08,.1);break}
 case'headset':{const t=new T.Mesh(new T.TorusGeometry(.8,.08,8,24,Math.PI),M('#23252b'));t.position.y=.15;h.add(t);for(const s of[-1,1]){const q=cyl(h,.3,.3,.25,c,s*.76,.1,0,18);q.rotation.z=Math.PI/2}break}}
 for(const k of o.gear||[])switch(k){
 case'backpack':box(b,1.6,1.8,.8,o.gc||'#3f9a8a',0,1.05,-.9,.2);box(b,1.1,.8,.3,o.gc||'#3f9a8a',0,.75,-1.4,.12);for(const s of[-1,1])box(b,.22,1.9,.08,o.gc||'#3f9a8a',s*.6,1.05,.53,.03);break;
 case'apron':box(b,1.5,1.9,.1,o.gc||'#fff',0,.65,.56,.04);box(b,1.9,1.2,.1,o.gc||'#fff',0,-.3,.6,.04);break;
 case'armor':{const g=metal(o.gc||'#b9c0cc');box(b,2.12,1.7,1.16,g,0,1.1,0,.2);for(const s of[-1,1]){const q=sph(b,.66,g,s*1.35,1.85,0);q.scale.y=.75}box(b,2.14,.24,1.18,'#7a4a2a',0,.2,0,.06);break}
 case'beard':{const c=o.beard||o.hair;box(h,1.24,.4,.34,c,0,-.66,.5,.14);box(h,.85,.6,.3,c,0,-1,.48,.14);for(const q of[-1,1]){box(h,.2,.75,.34,c,q*.58,-.35,.48,.08);const z=box(h,.36,.13,.14,c,q*.16,-.125,.65,.06);z.rotation.z=-q*.2};break}
 case'scarf':cyl(b,.85,.95,.42,o.gc||'#e0473c',0,2.06,0,18);box(b,.4,1.3,.18,o.gc||'#e0473c',.45,1.35,.58,.07);break;
 case'belt':box(b,2.06,.3,1.08,'#5a3a22',0,.12,0,.05);box(b,.5,.4,.1,'#ffd34d',0,.12,.56,.05);break;
 case'robe':{const r=cyl(b,1.1,1.6,2.1,mat(TX.cloth(o.shirt)),0,-.75,0,4);r.rotation.y=Math.PI/4;r.scale.z=.85;break}
 case'tank':for(const s of[-1,1])cyl(b,.36,.36,1.7,metal(o.gc||'#f2b420'),s*.42,1,-.85,16);break}}
const bmp=(m)=>{m.bumpMap=m.map;m.bumpScale=.6;return m};const dark=(c,k)=>'#'+new T.Color(c).multiplyScalar(k).getHexString();
const IR=[['#9a5b2a','#4f2b14'],['#4f93d8','#1f4a86'],['#63b06a','#24603a'],['#8a6ad0','#43307c'],['#b5762e','#5f3513']];let pc=0;
export function person(p,o){o={skin:'#f2c199',shirt:'#4a7',pants:'#345',hair:'#532',style:'short',shoe:'#2b2730',...o};const I=IR[o.iris??(pc++%5)];
 const st={eye:o.eye,lash:o.lash,blush:o.blush,freck:o.freck,patch:o.patch,iris:I[0],iris2:I[1],b3:1};const root=grp(p),body=grp(root,0,2,0),sh=bmp(mat(o.pattern?TX.pat(o.shirt,o.pattern,o.pc||'#fff'):TX.cloth(o.shirt))),pt=bmp(mat(TX.cloth(o.pants))),sl=o.sleeve?bmp(mat(TX.cloth(o.sleeve))):sh;
 const skin=new T.MeshStandardMaterial({color:o.skin,roughness:.52,envMapIntensity:.6}),skinD=M(dark(o.skin,.86));
 // torso: rounded chest, waist, hem and collar
 box(body,2,1.62,1.06,sh,0,1.18,0,.24);box(body,1.9,.8,1,sh,0,.44,0,.18);box(body,1.96,.16,1.05,typeof o.shirt=='string'?dark(o.shirt,.8):sh,0,.1,0,.07);cyl(body,.36,.42,.4,skin,0,2.06,0,18);const col=new T.Mesh(new T.TorusGeometry(.46,.1,10,24),M(dark(o.shirt,.82)));col.rotation.x=Math.PI/2;col.position.y=1.98;col.scale.y=.86;col.castShadow=true;body.add(col);
 if(o.stripe){box(body,2.04,.36,1.1,o.stripe,0,1.1,0,.12)}
 if(o.inner){box(body,.8,1.86,.08,o.inner,0,1,.5,.03);for(const s of[-1,1]){const l=box(body,.16,1.8,.1,o.lapel||'#222',s*.42,1,.53,.04);l.rotation.z=s*.05}}
 if(o.emblem){const e=new T.Mesh(new T.CircleGeometry(.62,36),new T.MeshStandardMaterial({roughness:.5,map:tex(256,256,g=>{g.fillStyle=o.ec||'#fff';g.fillRect(0,0,256,256);g.fillStyle=o.ef||'#ffd34d';g.beginPath();if(o.emblem=='bolt'){[[150,30],[70,140],[122,140],[100,226],[188,108],[134,108]].forEach(p=>g.lineTo(...p))}else if(o.emblem=='heart'){g.moveTo(128,205);g.bezierCurveTo(20,120,70,40,128,95);g.bezierCurveTo(186,40,236,120,128,205)}else{for(let a=0;a<10;a++){const r=a%2?38:92,q=a*.628-1.57;g.lineTo(128+Math.cos(q)*r,132+Math.sin(q)*r)}}g.fill()})}));e.position.set(0,1.18,.541);body.add(e)}
 if(o.tie){box(body,.2,1.05,.07,o.tie,0,1.12,.58,.03);box(body,.28,.22,.12,o.tie,0,1.74,.57,.05)}
 if(o.hood){box(body,1.5,.45,.6,sh,0,2,-.35,.2);for(const s of[-1,1])cyl(body,.035,.035,.6,'#fff',s*.25,1.6,.56,8);box(body,1.2,.5,.12,M(dark(o.shirt,.9)),0,.55,.5,.06)}
 if(o.sash){const s=box(body,.4,2.5,1.12,o.sash,0,1,0,.04);s.rotation.z=.72;s.scale.y=.95}
 if(o.skirt){const k=new T.Mesh(new T.CylinderGeometry(1,1.42,1.05,24,1),bmp(mat(TX.cloth(o.skirt))));k.position.y=-.2;k.scale.z=.82;k.castShadow=k.receiveShadow=true;body.add(k)}
 // limbs: upper part + elbow/knee, hands with thumb and fingers, shoes with soles
 const arm=(x,s)=>{const g=grp(body,x,1.82,0);const sd=sph(g,.43,sl,s*.02,-.04,0);sd.scale.y=.9;box(g,.86,1.12,.88,sl,0,-.46,0,.22);const e=grp(g,0,-.8,0);box(e,.85,.98,.86,o.tee?skin:sl,0,-.2,0,.22);if(o.tee)box(g,.94,.2,.96,dark(o.shirt,.82),0,-.72,0,.08);if(!o.tee)box(e,.9,.18,.9,typeof (o.sleeve||o.shirt)=='string'?dark(o.sleeve||o.shirt,.82):sl,0,-.6,0,.08);const h=grp(e,0,-.86,0);box(h,.76,.56,.66,skin,0,0,0,.2);box(h,.7,.3,.5,skin,0,-.26,.04,.14);const t=box(h,.24,.42,.26,skin,-s*.36,-.02,.2,.11);t.rotation.z=-s*.45;g.el=e;g.hand=h;return g};
 const leg=(x)=>{const g=grp(body,x,0,0);box(g,.95,1.12,.95,pt,0,-.48,0,.17);const k=grp(g,0,-.85,0);box(k,.94,1.02,.94,pt,0,-.22,0,.18);box(k,.96,.16,.96,M(dark(o.pants,.8)),0,-.68,0,.07);const c=o.shoe,f=grp(k,0,-.95,.07);box(f,.98,.4,1.22,c,0,.02,.04,.17);box(f,1.02,.14,1.3,c=='#fff'||c=='#f4f1ea'||c=='#f5f2ea'?'#c9ccd6':'#f3f1ec',0,-.15,.05,.06);for(const z of[.28,.46])box(f,.5,.05,.07,'#f7f5ef',0,.23,z,.02);g.kn=k;g.foot=f;return g};
 const aL=arm(-1.42,-1),aR=arm(1.42,1),lL=leg(-.5),lR=leg(.5);
 // head: rounded, ears, nose, 3D brows
 const head=grp(body,0,2.68,0);box(head,1.34,1.3,1.24,skin,0,0,0,.4);for(const s of[-1,1]){const e=sph(head,.2,skin,s*.68,-.04,-.02);e.scale.set(.55,1,.8);const i=sph(head,.11,skinD,s*.74,-.04,.03);i.scale.set(.4,1,.8)}
 HAIR[['cap','beanie','chef','viking','helmet','pirate'].includes(o.hat)?(['short','bald','none'].includes(o.style)?'bald':o.style=='braids'?'sidebraids':'sides'):o.style](head,M(o.hair));
 const face=new T.Mesh(new T.PlaneGeometry(1.2,1.2),drawFace('smile','flat',0,0,0,st));face.position.set(0,-.06,.635);head.add(face);const ns=sph(head,.095,skinD,0,-.1,.66);ns.scale.set(1,.82,.8);ns.castShadow=false;
 const bc=o.brow||(o.hair=='#eee'||/^#[ef]/.test(o.hair)&&o.style!='afro'?dark(o.hair,.82):dark(o.hair,.9)),br=[-1,1].map(s=>{const g=grp(head,s*.23,.31,.655);box(g,.34,.095,.1,bc,0,0,0,.045);return g});if(o.patch)br[1].visible=false;
 if(o.stache)for(const q of[-1,1]){const z=box(head,.34,.13,.13,o.hair,q*.15,-.19,.66,.06);z.rotation.z=-q*.22}
 if(o.glasses){for(const s of[-1,1]){const t=new T.Mesh(new T.TorusGeometry(.225,.04,10,24),std2('#23232b',.2));t.position.set(s*.23,.03,.7);t.castShadow=true;head.add(t);const g=new T.Mesh(new T.CircleGeometry(.21,22),new T.MeshStandardMaterial({color:'#dff2ff',transparent:true,opacity:.16,roughness:.05,envMapIntensity:3}));g.position.set(s*.23,.03,.705);head.add(g);box(head,.05,.05,.7,'#23232b',s*.64,.05,.34)}box(head,.1,.05,.05,'#23232b',0,.05,.72)}
 if(o.hat=='top'){cyl(head,1,1,.12,'#1d1a22',0,.72,0,32);cyl(head,.7,.62,1.15,'#1d1a22',0,1.3,0,32);cyl(head,.66,.65,.22,'#b3262e',0,.9,0,32)}
 if(o.hat=='party'){const c=cyl(head,0,.42,1,o.hc||'#ff5d8f',0,1.35,0,20);c.rotation.z=.12;sph(head,.14,'#ffe14d',-.05,1.88,0)}
 gear(o,head,body,root);if(o.w||o.h){const h=o.h||1,w=(o.w||1)*h;root.scale.set(w,h,w);head.scale.setScalar((o.head||1));head.scale.x*=h/w*Math.min(1.12,o.w||1);head.scale.z*=h/w*Math.min(1.12,o.w||1)}
 let gx=0,gy=0,kind='smile',brow='flat',bent=null;const ph=(o.hair.length+o.shirt.charCodeAt(2)*.37+pc*1.3)%6.28;
 const BW={flat:[0,0],sad:[.42,.03],mad:[-.46,-.045],up:[.1,.13]};
 const P={root,body,aL,aR,lL,lR,head,face,o,nose:ns,brows:br,
  look(x=0,y=0){gx=Math.max(-1,Math.min(1,Math.round(x*4)/4));gy=Math.max(-1,Math.min(1,Math.round(y*4)/4));return P},
  ex(k,b='flat',t=0){kind=k;brow=k=='angry'?'mad':b;const bl=k!='shock'&&k!='wow'&&((t+ph)%2.9)<.1;face.material=drawFace(k,'flat',bl?1:0,gx,gy,st);return P},
  at(x,y,z,ry=0){gx=gy=0;bent=null;root.position.set(x,y,z);root.rotation.set(0,ry,0);body.rotation.set(0,0,0);body.position.set(0,2,0);head.rotation.set(0,0,0);for(const l of[aL,aR,lL,lR])l.rotation.set(0,0,0);aL.rotation.z=-.1;aR.rotation.z=.1;aL.el.rotation.set(0,0,0);aR.el.rotation.set(0,0,0);lL.kn.rotation.set(0,0,0);lR.kn.rotation.set(0,0,0);root.visible=true;return P},
  // bend(elbowL,elbowR): set the elbows by hand, else they follow the arm
  bend(l,r){bent=[l,r];return P},
  // called by stage.js after posing: elbows, knees, brows, breathing
  finish(t){const e=(a,i)=>{const r=a.rotation;a.el.rotation.x=-(bent?bent[i]:Math.min(1.25,.16+Math.max(0,-r.x)*.42*(r.x>-2?1:.35)+Math.min(.5,Math.abs(r.z))*.35*(Math.abs(r.z)<1.5?1:.2)))};e(aL,0);e(aR,1);for(const l of[lL,lR]){if(l.kn.rotation.x===0)l.kn.rotation.x=l.rotation.x<-1.2?1.45:Math.max(0,l.rotation.x)*.95+Math.max(0,-l.rotation.x)*.22}
   const[r,y]=BW[brow]||BW.flat,hi={shock:.12,wow:.14,laugh:.07,grin:.04}[kind]||0,lo={sus:-.05,sleepy:-.05}[kind]||0;br.forEach((b,i)=>{const s=i?1:-1;b.rotation.z=-s*r+(kind=='smug'&&i?.25:0);b.position.y=(['beanie','helmet','viking','cap','ninja'].includes(o.hat)?.27:.31)+Math.min(['beanie','helmet','viking','cap','ninja'].includes(o.hat)?.1:.3,y+hi)+lo+(kind=='smug'&&i?.1:0);b.position.z=.66});
   const q=Math.sin(t*2.2+ph)*.012;body.scale.x===1&&body.scale.y===1&&(body.children[0].scale.set(1+q,1+q*.6,1+q*2))},
  walk(t,s=8,a=.75){const k=Math.sin(t*s)*a;lL.rotation.x=k;lR.rotation.x=-k;aL.rotation.x=-k*.95;aR.rotation.x=k*.95;body.position.y=2+Math.abs(Math.cos(t*s))*.16-.08;body.rotation.z=Math.sin(t*s)*.045;body.rotation.y=Math.sin(t*s)*.1;head.rotation.y=-body.rotation.y*.8;return P},
  idle(t){const q=t+ph;body.rotation.z=Math.sin(q*1.6)*.028;body.position.x=Math.sin(q*1.6)*.05;lL.rotation.z=lR.rotation.z=-body.rotation.z;head.rotation.z=Math.sin(q*1.3)*.05;head.rotation.y=Math.sin(q*.9)*.08;aL.rotation.x=Math.sin(q*2)*.07;aR.rotation.x=-Math.sin(q*2)*.07;return P},
  run(t,s=13){P.walk(t,s,1.1);body.rotation.x=.2;return P},
  wave(t){aR.rotation.set(0,0,2.5+Math.sin(t*9)*.3);return P},point(y=0){aR.rotation.set(-1.55+y,0,0);bent=[.2,.02];return P},cheer(t){aL.rotation.set(0,0,-2.6+Math.sin(t*9)*.22);aR.rotation.set(0,0,2.6-Math.sin(t*9+.6)*.22);body.position.y=2+Math.abs(Math.sin(t*6))*.5;lL.rotation.x=-Math.max(0,Math.sin(t*6))*.5;lR.rotation.x=-Math.max(0,-Math.sin(t*6))*.5;body.rotation.z=Math.sin(t*6)*.05;return P},
  think(){aR.rotation.set(-1.35,0,-.35);bent=[.2,1.55];head.rotation.z=.1;return P},hips(){aL.rotation.set(.35,0,-.75);aR.rotation.set(.35,0,.75);bent=[1.2,1.2];return P},arms(){aL.rotation.set(-.75,0,.35);aR.rotation.set(-.8,0,-.35);bent=[1.25,1.3];return P},hold(y=0){aL.rotation.set(-.95+y,0,.2);aR.rotation.set(-.95+y,0,-.2);bent=[.75,.75];return P},
  scared(t){aL.rotation.set(-2.2,0,.35);aR.rotation.set(-2.2,0,-.35);bent=[1.1,1.1];body.rotation.z=Math.sin(t*38)*.025;lL.rotation.z=.12;lR.rotation.z=-.12;return P},sit(){lL.rotation.x=lR.rotation.x=-1.5;body.position.y=1.35;return P},
  talk(t,b='flat'){const m=Math.sin(t*21)+Math.sin(t*13.3);LIPS.on?P.ex(LIPS.k?'o'+LIPS.k:'smile',b,t):P.ex(m>0?'talk':'smile',b,t);head.rotation.x=Math.sin(t*7)*.06;head.rotation.z=Math.sin(t*4.3)*.08;body.rotation.y=Math.sin(t*2.6)*.06;return P}};
 return P}
const std2=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r,envMapIntensity:1.2});
// ---------- town pieces
const glass=new T.MeshStandardMaterial({color:'#a9cbd8',emissive:'#ffcf8a',emissiveIntensity:.22,roughness:.15,envMapIntensity:1.2});
export function win(p,x,y,z,ry=0,w=2.4,h=2.6){const g=grp(p,x,y,z);g.rotation.y=ry;box(g,w+.4,h+.4,.2,'#f7f0e4',0,0,0);box(g,w,h,.26,glass,0,0,0);box(g,.14,h,.32,'#f7f0e4');box(g,w,.14,.32,'#f7f0e4');box(g,w+.8,.22,.6,'#efe4d2',0,-h/2-.25,.12)}
export function house(p,x,z,ry,c,rc,brick){const g=grp(p,x,0,z);g.rotation.y=ry;const m=mat(brick?TX.brick(c,2,1.2):TX.siding(c,1,2));box(g,14,8,11,m,0,4,0);
 const sh=new T.Shape();sh.moveTo(-5.5,0);sh.lineTo(5.5,0);sh.lineTo(0,4.6);const ge=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:13.9,bevelEnabled:false}),M(c));ge.rotation.y=Math.PI/2;ge.position.set(-6.95,8,0);ge.castShadow=true;g.add(ge);
 const a=Math.atan2(4.6,5.5),rm=mat(TX.shingle(rc,4,2));for(const s of[-1,1]){const r=box(g,15.6,.4,8.4,rm,0,10.1,s*3.1);r.rotation.x=s*a}
 box(g,2.4,4.6,.3,'#7c3b2c',0,2.3,5.55);sph(g,.15,'#ffd34d',.8,2.3,5.8);box(g,3.4,.3,2,'#d8cbb8',0,.15,6.3);box(g,3.6,.25,2.2,rc,0,5.2,6.3);
 win(g,-4.4,3.9,5.55);win(g,4.4,3.9,5.55);box(g,1.5,3.6,1.5,mat(TX.brick('#b5694a',.4,.8)),4.4,12,-1.6);
 for(const s of[-1,1])for(let i=0;i<3;i++){sph(g,.85,i%2?'#5fae3a':'#4a9436',s*(2.9+i*1.4),.6,6.4);for(let k=0;k<3;k++)sph(g,.14,['#ff6f91','#ffd34d','#ffffff','#ff9a56'][(i+k)%4],s*(2.9+i*1.4)+(k-1)*.45,1.15+(k%2)*.15,6.95-(k%2)*.1)}for(const s of[-1,1]){box(g,.5,2.9,.18,rc,-4.4+s*1.65,3.9,5.6,.04);box(g,.5,2.9,.18,rc,4.4+s*1.65,3.9,5.6,.04)}sph(g,.28,new T.MeshBasicMaterial({color:'#fff0b8',toneMapped:false}),1.7,4.4,5.8);return g}
export function tree(p,x,z,s=1){const g=grp(p,x,0,z);g.scale.setScalar(s);cyl(g,.42,.66,5,'#7d5236',0,2.5,0,10);for(const[a,b]of[[.9,.5],[-.9,-.3]]){const l=cyl(g,.16,.24,2.2,'#7d5236',a*.8,4.4,b*.5,8);l.rotation.z=-a*.7}const c=[['#57a839','#6cc046','#479030'],['#4f9f45','#67b957','#3f8638'],['#79b637','#93cc4b','#62992a']][(rnd()*3)|0];for(const[X,Y,Z,r,k]of[[0,6.5,0,2.3,0],[1.6,5.8,.6,1.75,1],[-1.6,5.9,-.3,1.8,2],[.3,8.1,.2,1.65,1],[-.9,7.3,1,1.4,1],[1.1,7.1,-.9,1.5,0],[0,5.4,1.5,1.4,2],[.9,6.4,1.5,1.1,1]]){const o=sph(g,r,c[k],X,Y,Z);o.scale.y=.9}return g}
export function lamp(p,x,z){const g=grp(p,x,0,z);cyl(g,.45,.55,.6,'#23212a',0,.3,0);cyl(g,.16,.2,8,'#23212a',0,4,0,12);const b=box(g,.9,1.3,.9,new T.MeshBasicMaterial({color:'#ffe9a8'}),0,8.6,0,.1);b.castShadow=false;cyl(g,.2,.85,.5,'#23212a',0,9.5,0,4).rotation.y=Math.PI/4;box(g,1.1,.16,1.1,'#23212a',0,7.9,0);return g}
export function hall(p,x,z,ry,txt,c='#cf9c78',bl='#3557a8'){const g=grp(p,x,0,z);g.rotation.y=ry;box(g,30,12,12,mat(TX.brick(c,4,1.7)),0,6,0);box(g,31,1,13,'#f5ede0',0,12.3,0);box(g,31,.8,12.6,'#e6d8c4',0,.4,0);
 box(g,9,16,13.6,mat(TX.brick(c,1.3,2.2)),0,8,.4);const r=cyl(g,0,7.6,5,mat(TX.shingle('#b5523f',4,2)),0,18.6,.4,4);r.rotation.y=Math.PI/4;
 const k=cyl(g,1.9,1.9,.4,'#fffaf0',0,13.2,7.3,32);k.rotation.x=Math.PI/2;box(g,.16,1.3,.1,'#222',0,13.7,7.56);box(g,.9,.16,.1,'#222',.4,13.2,7.56);
 sign(g,txt,8,1.7,bl,'#fff',0,9.9,7.25);for(const s of[-1,1]){cyl(g,.45,.45,8,'#fbf5ea',s*3.6,4,8.2);box(g,2,6,.3,bl,s*1.05,3,7.25);for(let i=0;i<3;i++){win(g,s*(6.6+i*3.4),3.8,6.05,0,2,2.8);win(g,s*(6.6+i*3.4),8.6,6.05,0,2,2.6)}}box(g,9.4,.8,3,'#f5ede0',0,8.4,8);for(let i=0;i<3;i++)box(g,9+i*1.2,.4,1.2,'#d9cdbb',0,1-i*.4,8.6+i*1.1);return g}
export function car(p,x,z,ry,c){const g=grp(p,x,0,z);g.rotation.y=ry;const m=new T.MeshStandardMaterial({color:c,roughness:.2,metalness:.05,envMapIntensity:1.6}),gl=new T.MeshStandardMaterial({color:'#9fd0e8',roughness:.06,envMapIntensity:2}),ch=new T.MeshStandardMaterial({color:'#e3e8ee',roughness:.2,metalness:.7});box(g,4.5,1.35,9,m,0,1.55,0,.45);box(g,4.6,.4,9.1,'#33353d',0,.85,0,.18);box(g,3.9,1.55,4.7,gl,0,2.85,-.4,.5);box(g,3.95,.35,3.9,m,0,3.6,-.45,.17);for(const s of[-1,1])box(g,.2,1.5,.35,m,s*1.9,2.8,-.5,.08);
for(const a of[-1,1])for(const b of[-1,1]){const w=cyl(g,.9,.9,.62,'#24242b',a*2.02,.9,b*2.8,24);w.rotation.z=Math.PI/2;const h=cyl(g,.46,.46,.66,ch,a*2.03,.9,b*2.8,16);h.rotation.z=Math.PI/2}for(const a of[-1,1]){const l=cyl(g,.42,.42,.16,new T.MeshBasicMaterial({color:'#fff8dc',toneMapped:false}),a*1.5,1.75,4.46,20);l.rotation.x=Math.PI/2;box(g,.8,.35,.1,'#e0352b',a*1.5,1.75,-4.5,.04);box(g,.3,.2,.5,m,a*2.3,2.4,1.5,.08)}box(g,1.7,.42,.12,ch,0,1.5,4.5,.06);box(g,4.3,.35,.35,ch,0,.95,4.5,.15);return g}
// hole rim: dark disc + broken slabs
export function rim(p,r=1.6,c='#c9ad98',n=13,flat){const g=grp(p);const pts=[];for(let i=0;i<22;i++){const a=i/22*6.283;pts.push(new T.Vector2(Math.cos(a)*r*(.95+rnd()*.25),Math.sin(a)*r*(.95+rnd()*.25)))}
 const d=new T.Mesh(new T.ShapeGeometry(new T.Shape(pts)),new T.MeshBasicMaterial({color:'#1c1310'}));d.rotation.x=-Math.PI/2;d.position.y=.03;g.add(d);g.slabs=[];
 for(let i=0;i<n;i++){const a=i/n*6.283+rnd()*.3,s=.5+rnd()*.7;const b=box(g,s*1.5,flat?.12:.3,s,jit(c,.2),Math.cos(a)*r*1.12,.12,Math.sin(a)*r*1.12);b.rotation.set(0,-a+Math.PI/2,0);b.rotateX(.35+rnd()*.35);g.slabs.push(b)}
 const cr=new T.Mesh(new T.PlaneGeometry(r*5,r*5),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:cracks()}));cr.rotation.x=-Math.PI/2;cr.position.y=.025;g.add(cr);return g}
export const cracks=()=>tex(512,512,g=>{g.strokeStyle='rgba(40,25,18,.9)';for(let i=0;i<13;i++){let a=i/13*6.283+rnd()*.3,x=256,y=256,w=7;g.beginPath();const n=6+rnd()*4;for(let k=0;k<n;k++){const nx=x+Math.cos(a)*25,ny=y+Math.sin(a)*25;g.lineWidth=w*=.8;g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke();x=nx;y=ny;a+=(rnd()-.5)*1.1}}});
export function burst(p,n,c,sp=9,sz=.45){const g=grp(p);g.b=[];for(let i=0;i<n;i++){const a=rnd()*6.283,v=sp*(.4+rnd()*.7);const o=box(g,sz*(.6+rnd()),sz*(.4+rnd()*.5),sz*(.6+rnd()),jit(c,.3));g.b.push([o,Math.cos(a)*v*.5,v,Math.sin(a)*v*.5,rnd()*9])}
 g.d=[];for(let i=0;i<9;i++){const a=i/9*6.283;const o=new T.Mesh(new T.SphereGeometry(1,12,9),new T.MeshLambertMaterial({color:'#eadccb',transparent:true,depthWrite:false}));g.add(o);g.d.push([o,Math.cos(a),Math.sin(a)])}
 g.run=(t)=>{g.visible=t>0&&t<1.7;if(!g.visible)return;for(const[o,x,y,z,r]of g.b){o.position.set(x*t,Math.max(.1,y*t-15*t*t),z*t);o.rotation.set(r*t*2,r*t,0)}for(const[o,x,z]of g.d){const k=1-Math.exp(-t*4);o.position.set(x*(1+k*2.2),.4+k*.7,z*(1+k*2.2));o.scale.setScalar(.3+k*.55);o.material.opacity=Math.max(0,.4*(1-t/1.1));o.visible=t<1.1}};g.visible=false;return g}
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,k)=>a+(b-a)*k, ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)}, back=x=>{x=cl(x);return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)};
