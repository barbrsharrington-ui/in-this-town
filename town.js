import * as T from 'three';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
export {T};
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
 siding:(c,rx,ry)=>tex(256,256,(g,w)=>{g.fillStyle=c;g.fillRect(0,0,w,w);for(let y=0;y<256;y+=32){g.fillStyle='rgba(0,0,0,.17)';g.fillRect(0,y,w,3);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,y+3,w,3)}},rx,ry),
 shingle:(c,rx,ry)=>tex(256,256,(g,w)=>{g.fillStyle=c;g.fillRect(0,0,w,w);for(let y=0;y<8;y++)for(let x=-1;x<8;x++){g.fillStyle=jit(c,.22);g.fillRect(x*32+(y%2)*16+1,y*32+2,30,30)}},rx,ry)};
const L=(o)=>new T.MeshLambertMaterial(o); const cache={};
export const M=c=>c.isMaterial?c:(cache[c]??=L({color:c}));
export const mat=map=>L({map});
export const box=(p,w,h,d,m,x=0,y=0,z=0,r=0)=>{const g=r?new RoundedBoxGeometry(w,h,d,4,r):new T.BoxGeometry(w,h,d);const o=new T.Mesh(g,M(m));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
export const cyl=(p,a,b,h,m,x=0,y=0,z=0,s=20)=>{const o=new T.Mesh(new T.CylinderGeometry(a,b,h,s),M(m));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
export const sph=(p,r,m,x=0,y=0,z=0)=>{const o=new T.Mesh(new T.SphereGeometry(r,22,16),M(m));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
export const grp=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
export const sign=(p,txt,w,h,bg,fg,x,y,z,font='800 110px Montserrat')=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),L({map:tex(1024,Math.round(1024*h/w),(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.fillStyle=fg;g.font=font;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,W/2,H/2+6)})}));o.position.set(x,y,z);p.add(o);return o};
// ---------- characters
const FACE={};
function drawFace(kind,brow,blink){const k=kind+brow+blink;return FACE[k]??=new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(256,256,g=>{g.strokeStyle=g.fillStyle='#221613';g.lineCap='round';g.lineWidth=11;
 for(const s of[-1,1]){const x=128+s*46;
  if(blink){g.beginPath();g.moveTo(x-14,112);g.lineTo(x+14,112);g.stroke()}
  else if(kind=='shock'){g.fillStyle='#fff';g.beginPath();g.ellipse(x,106,26,32,0,0,7);g.fill();g.lineWidth=6;g.stroke();g.fillStyle='#221613';g.beginPath();g.arc(x,108,11,0,7);g.fill()}
  else{g.beginPath();g.ellipse(x,108,12,20,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+4,100,5,0,7);g.fill();g.fillStyle='#221613'}
  g.lineWidth=10;const b={flat:[0,0],sad:[-11,7],mad:[9,-9],up:[-8,-8]}[brow];g.beginPath();g.moveTo(x-s*18,66+b[0]*(1)+(brow=='up'?-6:0));g.lineTo(x+s*18,66+b[1]);g.stroke()}
 g.lineWidth=10;g.beginPath();
 if(kind=='smile'){g.arc(128,150,36,.35,Math.PI-.35);g.stroke()}
 else if(kind=='sad'||kind=='worry'){g.arc(128,206,32,Math.PI+.5,-.5);g.stroke()}
 else if(kind=='flat'){g.moveTo(104,180);g.lineTo(152,180);g.stroke()}
 else if(kind=='shock'){g.ellipse(128,194,17,25,0,0,7);g.fill()}
 else if(kind=='talk'){g.fillStyle='#5a1a1c';g.ellipse(128,178,27,21,0,0,7);g.fill();g.fillStyle='#e7777c';g.beginPath();g.ellipse(128,190,16,8,0,0,7);g.fill()}
 else if(kind=='grin'){g.fillStyle='#fff';g.moveTo(90,164);g.lineTo(166,164);g.arc(128,164,38,0,Math.PI);g.fill();g.lineWidth=7;g.stroke()}})})}
const HAIR={
 messy(h,c){box(h,1.42,.5,1.4,c,0,.62,-.04,.2);for(const[x,y,z,r]of[[-.5,.72,.5,.3],[-.1,.8,.55,-.25],[.35,.76,.5,.35],[.6,.6,.1,-.3],[-.62,.6,0,.3],[0,.95,0,.2],[.3,.92,-.3,-.4],[-.35,.92,-.2,.5]]){const b=box(h,.5,.42,.5,c,x,y,z,.12);b.rotation.set(r,r*2,r)}box(h,1.4,.8,.35,c,0,.3,-.55,.15)},
 short(h,c){box(h,1.4,.46,1.4,c,0,.64,-.02,.2);box(h,1.4,.7,.4,c,0,.3,-.52,.15);box(h,.9,.3,.3,c,.2,.66,.58,.12)},
 long(h,c){box(h,1.48,.5,1.46,c,0,.62,-.02,.22);box(h,1.48,1.9,.45,c,0,-.25,-.55,.2);for(const s of[-1,1])box(h,.28,1.5,.7,c,s*.68,-.1,-.2,.12);const b=box(h,1,.34,.3,c,-.18,.6,.6,.14);b.rotation.z=.15},
 bun(h,c){HAIR.short(h,c);sph(h,.45,c,0,1.15,-.25);for(const s of[-1,1])box(h,.22,.9,.5,c,s*.68,.2,0,.1)},
 pony(h,c){HAIR.short(h,c);const b=box(h,.45,1.4,.45,c,0,.05,-1,.2);b.rotation.x=.35;box(h,.3,.3,.3,'#e84a5f',0,.65,-.85,.1)},
 bald(h,c){for(const s of[-1,1])box(h,.2,.5,.9,c,s*.65,.15,-.15,.08);box(h,1.3,.5,.25,c,0,.15,-.6,.1)}};
export function person(p,o){o={skin:'#f2c199',shirt:'#4a7',pants:'#345',hair:'#532',style:'short',shoe:'#2b2730',...o};
 const root=grp(p),body=grp(root,0,2,0),sh=mat(TX.cloth(o.shirt)),pt=mat(TX.cloth(o.pants)),sl=o.sleeve?mat(TX.cloth(o.sleeve)):sh;
 box(body,2,2,1,sh,0,1,0,.1);
 if(o.stripe)box(body,2.03,.36,1.03,o.stripe,0,1.1,0,.06);
 if(o.inner){box(body,.8,1.96,.06,o.inner,0,1,.5);for(const s of[-1,1])box(body,.12,1.9,.08,o.lapel||'#222',s*.42,1,.52,.03)}
 if(o.tie)box(body,.2,1.2,.05,o.tie,0,1.2,.56);
 if(o.hood){box(body,1.5,.45,.6,sh,0,2,-.35,.2);for(const s of[-1,1])cyl(body,.035,.035,.6,'#fff',s*.25,1.6,.53,8)}
 if(o.sash){const s=box(body,.4,2.5,1.06,o.sash,0,1,0,.04);s.rotation.z=.72;s.scale.y=.95}
 if(o.skirt)cyl(body,1.02,1.45,1,mat(TX.cloth(o.skirt)),0,-.2,0,4).rotation.y=Math.PI/4;
 const limb=(x,y,m,foot)=>{const g=grp(body,x,y,0);if(foot){box(g,.96,1.6,.96,m,0,-.8,0,.08);box(g,1,.42,1.12,o.shoe,0,-1.79,.06,.1)}else{box(g,.94,1.5,.94,m,0,-.6,0,.1);box(g,.9,.45,.9,o.skin,0,-1.5,0,.14)}return g};
 const aL=limb(-1.48,1.82,sl),aR=limb(1.48,1.82,sl),lL=limb(-.5,0,pt,1),lR=limb(.5,0,pt,1);
 const head=grp(body,0,2.68,0);box(head,1.28,1.3,1.22,o.skin,0,0,0,.3);HAIR[o.style](head,M(o.hair));
 const face=new T.Mesh(new T.PlaneGeometry(1.15,1.15),drawFace('smile','flat',0));face.position.set(0,-.06,.618);head.add(face);
 if(o.stache)box(head,.7,.2,.15,o.hair,0,-.27,.64,.07);
 if(o.glasses)for(const s of[-1,1]){const t=new T.Mesh(new T.TorusGeometry(.2,.035,8,20),M('#222'));t.position.set(s*.22,.04,.67);head.add(t)}
 if(o.hat=='top'){cyl(head,1,1,.12,'#1d1a22',0,.78,0,28);cyl(head,.66,.62,1.1,'#1d1a22',0,1.35,0,28);cyl(head,.67,.67,.2,'#b3262e',0,.95,0,28)}
 if(o.hat=='party'){const c=cyl(head,0,.42,1,o.hc||'#ff5d8f',0,1.35,0,20);c.rotation.z=.12;sph(head,.14,'#ffe14d',-.05,1.88,0)}
 const P={root,body,aL,aR,lL,lR,head,face,
  ex(k,b='flat',t=0){const bl=k!='shock'&&((t+o.hair.length+o.shirt.charCodeAt(2)*.1)%2.7)<.1;face.material=drawFace(k,b,bl?1:0);return P},
  at(x,y,z,ry=0){root.position.set(x,y,z);root.rotation.set(0,ry,0);body.rotation.set(0,0,0);body.position.y=2;head.rotation.set(0,0,0);for(const l of[aL,aR,lL,lR])l.rotation.set(0,0,0);aL.rotation.z=-.06;aR.rotation.z=.06;root.visible=true;return P},
  walk(t,s=8,a=.75){const k=Math.sin(t*s)*a;lL.rotation.x=k;lR.rotation.x=-k;aL.rotation.x=-k*.9;aR.rotation.x=k*.9;body.position.y=2+Math.abs(Math.cos(t*s))*.1-.04;body.rotation.z=Math.sin(t*s)*.03;return P},
  idle(t){body.rotation.z=Math.sin(t*2.1)*.015;head.rotation.z=Math.sin(t*1.7)*.04;aL.rotation.x=Math.sin(t*2)*.06;aR.rotation.x=-Math.sin(t*2)*.06;return P},
  talk(t,b='flat'){const m=Math.sin(t*21)+Math.sin(t*13.3);P.ex(m>0?'talk':'smile',b,t);head.rotation.x=Math.sin(t*7)*.05;head.rotation.z=Math.sin(t*4.3)*.07;return P}};
 return P}
// ---------- town pieces
const glass=new T.MeshLambertMaterial({color:'#a9cbd8',emissive:'#ffcf8a',emissiveIntensity:.22});
export function win(p,x,y,z,ry=0,w=2.4,h=2.6){const g=grp(p,x,y,z);g.rotation.y=ry;box(g,w+.4,h+.4,.2,'#f7f0e4',0,0,0);box(g,w,h,.26,glass,0,0,0);box(g,.14,h,.32,'#f7f0e4');box(g,w,.14,.32,'#f7f0e4');box(g,w+.8,.22,.6,'#efe4d2',0,-h/2-.25,.12)}
export function house(p,x,z,ry,c,rc,brick){const g=grp(p,x,0,z);g.rotation.y=ry;const m=mat(brick?TX.brick(c,2,1.2):TX.siding(c,1,2));box(g,14,8,11,m,0,4,0);
 const sh=new T.Shape();sh.moveTo(-5.5,0);sh.lineTo(5.5,0);sh.lineTo(0,4.6);const ge=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:13.9,bevelEnabled:false}),M(c));ge.rotation.y=Math.PI/2;ge.position.set(-6.95,8,0);ge.castShadow=true;g.add(ge);
 const a=Math.atan2(4.6,5.5),rm=mat(TX.shingle(rc,4,2));for(const s of[-1,1]){const r=box(g,15.6,.4,8.4,rm,0,10.1,s*3.1);r.rotation.x=s*a}
 box(g,2.4,4.6,.3,'#7c3b2c',0,2.3,5.55);sph(g,.15,'#ffd34d',.8,2.3,5.8);box(g,3.4,.3,2,'#d8cbb8',0,.15,6.3);box(g,3.6,.25,2.2,rc,0,5.2,6.3);
 win(g,-4.4,3.9,5.55);win(g,4.4,3.9,5.55);box(g,1.5,3.6,1.5,mat(TX.brick('#b5694a',.4,.8)),4.4,12,-1.6);
 for(const s of[-1,1])for(let i=0;i<3;i++)sph(g,.85,i%2?'#5c9a3a':'#4d8a35',s*(2.9+i*1.4),.6,6.4);return g}
export function tree(p,x,z,s=1){const g=grp(p,x,0,z);g.scale.setScalar(s);cyl(g,.45,.62,5,'#7a5136',0,2.5,0,10);const c=['#5f9d3c','#6dab44','#548f36'];sph(g,2.5,c[0],0,6.6,0);sph(g,1.9,c[1],1.5,5.9,.6);sph(g,1.9,c[2],-1.5,6,-.4);sph(g,1.7,c[1],.2,8.3,.2);return g}
export function lamp(p,x,z){const g=grp(p,x,0,z);cyl(g,.45,.55,.6,'#23212a',0,.3,0);cyl(g,.16,.2,8,'#23212a',0,4,0,12);const b=box(g,.9,1.3,.9,new T.MeshBasicMaterial({color:'#ffe9a8'}),0,8.6,0,.1);b.castShadow=false;cyl(g,.2,.85,.5,'#23212a',0,9.5,0,4).rotation.y=Math.PI/4;box(g,1.1,.16,1.1,'#23212a',0,7.9,0);return g}
export function hall(p,x,z,ry,txt,c='#cf9c78',bl='#3557a8'){const g=grp(p,x,0,z);g.rotation.y=ry;box(g,30,12,12,mat(TX.brick(c,4,1.7)),0,6,0);box(g,31,1,13,'#f5ede0',0,12.3,0);box(g,31,.8,12.6,'#e6d8c4',0,.4,0);
 box(g,9,16,13.6,mat(TX.brick(c,1.3,2.2)),0,8,.4);const r=cyl(g,0,7.6,5,mat(TX.shingle('#b5523f',4,2)),0,18.6,.4,4);r.rotation.y=Math.PI/4;
 const k=cyl(g,1.9,1.9,.4,'#fffaf0',0,13.2,7.3,32);k.rotation.x=Math.PI/2;box(g,.16,1.3,.1,'#222',0,13.7,7.56);box(g,.9,.16,.1,'#222',.4,13.2,7.56);
 sign(g,txt,8,1.7,bl,'#fff',0,9.9,7.25);for(const s of[-1,1]){cyl(g,.45,.45,8,'#fbf5ea',s*3.6,4,8.2);box(g,2,6,.3,bl,s*1.05,3,7.25);for(let i=0;i<3;i++){win(g,s*(6.6+i*3.4),3.8,6.05,0,2,2.8);win(g,s*(6.6+i*3.4),8.6,6.05,0,2,2.6)}}box(g,9.4,.8,3,'#f5ede0',0,8.4,8);for(let i=0;i<3;i++)box(g,9+i*1.2,.4,1.2,'#d9cdbb',0,1-i*.4,8.6+i*1.1);return g}
export function car(p,x,z,ry,c){const g=grp(p,x,0,z);g.rotation.y=ry;box(g,4.4,1.5,9,c,0,1.5,0,.3);box(g,4,1.5,4.8,'#bcd9e6',0,2.9,-.3,.35);box(g,4.05,.3,4.4,c,0,3.65,-.3,.12);for(const a of[-1,1])for(const b of[-1,1]){const w=cyl(g,.85,.85,.6,'#222',a*2.05,.85,b*2.8);w.rotation.z=Math.PI/2}for(const a of[-1,1])box(g,.8,.45,.1,'#fff6cf',a*1.5,1.7,4.5);return g}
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
