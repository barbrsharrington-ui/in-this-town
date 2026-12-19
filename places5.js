// The courtroom: a judge's bench as tall as a house, a dock, jury boxes, and one very nice lamp (which is the moon).
export const PX5={court:16000};
export default ({T,TX,M,mat,tex,box,cyl,sph,grp,sign,tree,lamp,win,house,rnd,S})=>{const G={};const p=G.court=grp(S,PX5.court,0,0);
const S_=(c,r=.5,m=0,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,envMapIntensity:1,...o}),glow=c=>new T.MeshBasicMaterial({color:c,toneMapped:false});
const wood=(c,x=1,y=1)=>mat(TX.wood(c,x,y)),gold=S_('#f0b93a',.25,.6),W1=wood('#8a4f2b',2,1),W2=wood('#6b3820',2,1),W3=wood('#a9683a',2,1);
const ns=o=>{o.castShadow=false;return o};
// ---- room
const floor=new T.Mesh(new T.PlaneGeometry(40,60),S_('#fff',.22,0,{map:tex(512,512,g=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=(x+y)%2?'#f1e3cf':'#7c3f3a';g.fillRect(x*128,y*128,128,128);for(let i=0;i<9;i++){g.strokeStyle='rgba(255,255,255,.10)';g.lineWidth=2;g.beginPath();g.moveTo(x*128+rnd()*128,y*128);g.lineTo(x*128+rnd()*128,y*128+128);g.stroke()}}},4,6)}));floor.rotation.x=-Math.PI/2;floor.position.z=10;floor.receiveShadow=true;p.add(floor);
const carpet=box(p,4.6,.06,26,S_('#b3262e',.9),0,.04,14);for(const s of[-1,1])box(p,.3,.08,26,gold,s*2.15,.05,14);
const paper=(x,y)=>mat(tex(256,256,g=>{g.fillStyle='#1f7a78';g.fillRect(0,0,256,256);g.fillStyle='#2b918c';for(const s of[0,2])g.fillRect(s*64,0,64,256);g.fillStyle='rgba(255,220,120,.5)';for(const[a,b]of[[32,64],[96,192],[160,64],[224,192]]){g.beginPath();g.moveTo(a,b-15);g.lineTo(a+10,b);g.lineTo(a,b+15);g.lineTo(a-10,b);g.fill()}},x,y));
const wall=(w,x,z,ry)=>{const g=grp(p,x,0,z);g.rotation.y=ry;ns(box(g,w,28,.6,paper(w/7,4),0,14,0));ns(box(g,w,6.4,.5,W1,0,3.2,.3));ns(box(g,w,.5,.9,gold,0,6.6,.35,.1));ns(box(g,w,.9,.9,W2,0,.45,.45));ns(box(g,w,1.2,1.4,W2,0,26,.5));ns(box(g,w,.3,1.6,gold,0,25.2,.5));for(let i=0;i<w/3.4-1;i++)ns(box(g,2.4,4,.3,W3,-w/2+2.4+i*3.4,3.7,.5,.1));return g};
const back=wall(30,0,-12,0),left=wall(46,-14,10,Math.PI/2),right=wall(46,14,10,-Math.PI/2),front=G.front=wall(30,0,32,Math.PI);
const ceil=ns(box(p,30,.5,46,M('#e9d7b8'),0,28,10));for(let i=0;i<6;i++)ns(box(p,30,1,.9,W2,0,27.5,-9+i*8));
// night windows
const pane=glow('#1a2350');const wn=(g,x)=>{const q=grp(g,x,15,.4);ns(box(q,4.6,9,.2,W2,0,0,0,.1));ns(box(q,3.8,8.2,.3,pane,0,0,.02));for(let i=0;i<9;i++)ns(sph(q,.06+.05*(i%3),glow('#fff6c8'),Math.sin(i*5.1)*1.6,Math.cos(i*3.3)*3.6,.18));ns(box(q,.2,8.2,.4,W3,0,0,.05));for(const y of[-1.4,1.4])ns(box(q,3.8,.2,.4,W3,0,y,.05));for(const s of[-1,1])for(let i=0;i<3;i++)ns(cyl(q,.42,.5,10,S_(i%2?'#a51f2b':'#c22c38',.8),s*(2+i*.62),-.2,.4,12));ns(cyl(q,.14,.14,8,gold,0,5,.6,10).rotateZ(1.5708))};
wn(back,-9.4);wn(back,9.4);for(const g of[left,right])for(const x of[-15,-5,5,15])wn(g,x);
// doors in the front wall
ns(box(front,8.4,12,.6,W2,0,6,.5,.1));for(const s of[-1,1]){ns(box(front,3.6,11,.6,W3,s*1.9,5.6,.7,.1));ns(sph(front,.28,gold,s*.5,5.2,1.2))}
// columns
for(const s of[-1,1]){const g=grp(p,s*6.6,0,-11);cyl(g,.8,.9,24,S_('#f3e6cf',.4),0,12,0,20);box(g,2.2,1.4,2.2,gold,0,.7,0,.1);box(g,2.4,1.2,2.4,gold,0,23.4,0,.2);for(const y of[4,20])cyl(g,.98,.98,.3,gold,0,y,0,20)}
// ---- judge's bench, top at y=8
const B=G.bench=grp(p,0,0,-6.4);box(B,9,8,4,W1,0,4,0,.12);box(B,10,.6,4.8,W2,0,7.9,.1,.15);box(B,10,1,4.8,W2,0,.5,.1,.1);box(B,9.4,.25,4.3,gold,0,7.45,0,.08);for(const x of[-3,0,3]){box(B,2.4,5,.3,W3,x,4.1,2.05,.12);box(B,1.8,4.2,.12,W1,x,4.1,2.22,.1)}
{const g=grp(B,0,4.7,2.36);const d=cyl(g,1.5,1.5,.2,gold,0,0,0,36);d.rotation.x=1.5708;const e=cyl(g,1.28,1.28,.24,S_('#1f5f5d',.6),0,0,0,36);e.rotation.x=1.5708;box(g,.12,1.4,.1,gold,0,0,.18);box(g,1.5,.12,.1,gold,0,.55,.18);for(const s of[-1,1]){for(const a of[-.22,.22]){const c=box(g,.05,.62,.06,gold,s*.7+a*.5,.22,.18);c.rotation.z=a*1.6}const b=sph(g,.3,gold,s*.7,-.12,.18);b.scale.set(1,.45,.4)}box(g,.7,.12,.12,gold,0,-.7,.18)}
G.books=grp(B,0,8.2,.2);['#d8434a','#3f7ac0','#57a83f'].forEach((c,i)=>{const b=box(G.books,2.1-i*.15,.42,1.7,c,0,.2+i*.42,0,.08);b.rotation.y=(i-1)*.14;const q=box(G.books,2-i*.15,.28,1.72,'#fff6e0',.08,.2+i*.42,.03);q.rotation.y=(i-1)*.14});
// chair back behind the judge
{const c=grp(B,0,8,-2);box(c,3.4,6,.6,S_('#8e1f2c',.7),0,3,0,.4);box(c,3.9,.5,.8,gold,0,6,0,.2);for(const s of[-1,1]){box(c,.35,6.2,.8,gold,s*1.75,3,0,.12);sph(c,.36,gold,s*1.75,6.4,0)}}
// ---- the dock
const D=G.dock=grp(p,0,0,3);box(D,6.2,1.2,5,W2,0,.6,0,.12);box(D,6.4,.2,5.2,gold,0,1.2,0,.06);for(const z of[-2.3,2.3]){if(z<0)continue;box(D,6.2,.35,.4,W3,0,3,z,.1);for(let i=0;i<9;i++)cyl(D,.12,.12,1.7,W3,-2.8+i*.7,2.1,z,10)}for(const s of[-1,1]){box(D,.35,.35,4.8,W3,s*2.95,3,0,.1);for(let i=0;i<6;i++)cyl(D,.12,.12,1.7,W3,s*2.95,2.1,-2+i*.8,10);sph(D,.3,gold,s*2.95,3.35,2.3)}
// ---- jury boxes, two rows each. seats: G.seats = [x,y,z,ry]
G.seats=[];for(const s of[-1,1]){const g=grp(p,s*9.2,0,-1);for(let r=0;r<2;r++){box(g,3,1+r*1.5,11,W2,s*(r*2.6-.6),.5+r*.75,0,.08);for(let i=0;i<4;i++)G.seats.push([s*(8.8+r*2.6),1+r*1.5,-5+i*2.7,-s*(.95-i*.12)])}box(g,.3,2.4,11,W1,-s*2.3,1.6,0,.08);box(g,.6,.25,11.2,gold,-s*2.3,2.85,0,.08)}
// ---- two desks
G.desks=[-1,1].map(s=>{const g=grp(p,s*5.6,0,5.5);g.rotation.y=-s*.25;box(g,4.2,.3,2.2,W3,0,2.3,0,.08);box(g,3.9,2.1,.3,W1,0,1.1,.8,.06);box(g,.3,2.2,1.9,W1,-1.9,1.1,0,.06);box(g,.3,2.2,1.9,W1,1.9,1.1,0,.06);for(let i=0;i<3;i++){const b=box(g,1.2,.07,.9,'#fffdf2',s*.9,2.5+i*.07,0);b.rotation.y=i*.3}return g});
for(const s of[-1,1])for(const z of[2,14]){const g=grp(p,s*13.4,11,z);ns(box(g,.3,1.2,.8,gold,0,0,0,.1));ns(sph(g,.6,glow('#ffe7a6'),-s*.6,.7,0))}
// ---- the lamp
const moonTex=tex(1024,512,g=>{g.fillStyle='#fff0b4';g.fillRect(0,0,1024,512);for(let i=0;i<46;i++){const x=rnd()*1024,y=60+rnd()*392,r=9+rnd()*rnd()*62;g.fillStyle='rgba(214,170,84,.55)';g.beginPath();g.ellipse(x,y,r,r*.86,0,0,7);g.fill();g.fillStyle='rgba(238,204,126,.85)';g.beginPath();g.ellipse(x+r*.12,y+r*.14,r*.8,r*.7,0,0,7);g.fill()}});
// bites [x,y,r]: round notches cut through the right edge, seen from the front; inside is cheesy orange
G.mkMoon=(par,R,bites=[])=>{const geo=new T.SphereGeometry(R,120,80),P=geo.attributes.position,c=new Float32Array(P.count*3),v=new T.Vector3();for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);let hit=0;for(const[bx,by,br]of bites){const r=br*R*(1+.4*v.z/R),x=bx*R,y=by*R,l=Math.hypot(v.x,v.y)||1e-6;if(Math.hypot(v.x-x,v.y-y)<r){hit=1;const dx=v.x/l,dy=v.y/l,bd=x*dx+y*dy,q=bd*bd-x*x-y*y+r*r;if(q>0){const k=Math.min(l,Math.max(.1*R,bd-Math.sqrt(q)));v.x=dx*k;v.y=dy*k}}}P.setXYZ(i,v.x,v.y,v.z);c.set(hit?[1,.5,.12]:[1,1,1],i*3)}geo.setAttribute('color',new T.BufferAttribute(c,3));geo.computeVertexNormals();
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({map:moonTex,vertexColors:true,roughness:.8,emissive:'#ffd98a',emissiveMap:moonTex,emissiveIntensity:.36}));m.castShadow=false;par.add(m);return m};
G.BITES=[[.78,.72,.33],[1.0,.3,.36],[1.02,-.14,.31]];
const L=G.lampG=grp(p,0,17,-4.6);G.moonA=G.mkMoon(L,2.5);G.moonB=G.mkMoon(L,2.5,G.BITES);
const sh=G.shade=grp(L,0,1.5,0);{const c=new T.Mesh(new T.CylinderGeometry(1.3,3.1,2.5,40,1,true),S_('#d8434a',.7,0,{side:T.DoubleSide,emissive:'#7a1420',emissiveIntensity:.5}));c.position.y=.6;sh.add(c);for(let i=0;i<20;i++){const a=i/20*6.283;const b=ns(box(sh,.07,2.55,.07,'#f7d27a',Math.cos(a)*2.22,.6,Math.sin(a)*2.22));b.rotation.set(Math.sin(a)*-.62,0,Math.cos(a)*.62);const t=ns(cyl(sh,.05,.16,.55,gold,Math.cos(a)*3.1,-.85,Math.sin(a)*3.1,8))}const r=new T.Mesh(new T.TorusGeometry(3.1,.12,10,44),gold);r.rotation.x=1.5708;r.position.y=-.65;sh.add(r);cyl(sh,1.3,1.3,.15,gold,0,1.85,0,30)}
const ch=G.chain=grp(L,0,3.4,0);for(let i=0;i<16;i++){const t=new T.Mesh(new T.TorusGeometry(.2,.07,8,14),gold);t.position.y=i*.55+.3;t.rotation.y=i%2*1.57;ch.add(t)}const pull=G.pull=grp(L,2.7,-.4,.8);cyl(pull,.04,.04,2.4,gold,0,-1,0,6);sph(pull,.2,gold,0,-2.3,0);
G.light=new T.PointLight('#ffe2a0',0,46,1.6);S.add(G.light);
G.resetCourt=()=>{G.light.intensity=0;L.position.set(0,17,-4.6);L.rotation.set(0,0,0);L.visible=true;sh.visible=pull.visible=ch.visible=true;sh.position.set(0,.95,0);sh.rotation.set(0,0,0);G.moonA.visible=true;G.moonB.visible=false;front.visible=true};
// call every frame: k = how strong the lamp shines on the room
G.glow=(k=1)=>{G.light.position.set(PX5.court,12.4,0);G.light.intensity=k*170};G.resetCourt();return G};
