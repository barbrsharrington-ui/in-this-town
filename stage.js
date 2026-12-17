import {tex as TX_,T,TX,M,mat,box,cyl,sph,grp,sign,person,house,tree,lamp,hall,car,rim,burst,cracks,win,rnd,seed,cl,lerp,ss,back} from './town.js';
const Q='./episodes/'+new URLSearchParams(location.search).get('ep');
const TM=await(await fetch(Q+'/timing.json')).json();await document.fonts.load('800 80px Montserrat');await document.fonts.ready;
const W=1080,H=1920,R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.08;
const S=new T.Scene(),cam=new T.PerspectiveCamera(42,W/H,.2,600);
const hemi=new T.HemisphereLight('#cfe2ff','#b98d6a',1.75),sun=new T.DirectionalLight('#ffd9a0',3.5);S.add(hemi,sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;sun.shadow.radius=3;
const fill=new T.PointLight('#ffd9a8',0,60,1.2);S.add(fill);
const sky=new T.Mesh(new T.SphereGeometry(400,32,20),new T.MeshBasicMaterial({side:T.BackSide,fog:false,toneMapped:false,map:(()=>{const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d'),l=g.createLinearGradient(0,0,0,512);l.addColorStop(0,'#5aa5e6');l.addColorStop(.3,'#8fc6ee');l.addColorStop(.45,'#ffe3b0');l.addColorStop(.52,'#ffc987');l.addColorStop(1,'#e8a870');g.fillStyle=l;g.fillRect(0,0,1024,512);g.filter='blur(5px)';for(let i=0;i<26;i++){const x=rnd()*1024,y=110+rnd()*75;g.fillStyle='rgba(255,248,236,.75)';for(let k=0;k<5;k++){g.beginPath();g.ellipse(x+k*14-28,y-(k%2)*5,20,7+rnd()*5,0,0,7);g.fill()}}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})()}));S.add(sky);S.fog=new T.Fog('#ffd9a6',70,260);
// ===== outdoor
const out=grp(S);{const pl=(w,d,m,x,y,z)=>{const o=new T.Mesh(new T.PlaneGeometry(w,d),m);o.rotation.x=-Math.PI/2;o.position.set(x,y,z);o.receiveShadow=true;out.add(o)};
pl(400,400,mat(TX.grass(40,40)),0,-.04,0);const rd=mat(TX.road(3,30));pl(14,190,rd,0,0,5);for(const s of[-1,1]){box(out,.6,.3,190,'#d9d0c4',s*7.3,.05,5);pl(9,190,mat(TX.paver(1.5,32)),s*12,.02,5)}
pl(46,20,mat(TX.paver(8,3.4)),0,.03,-84);for(let z=-84;z<96;z+=7)box(out,.35,.03,3.4,'#ffd45a',0,.02,z);
const cs=['#f0cf96','#9fc4d8','#e9a58f','#c9dba4','#e6dcc8','#d7b3d4'],rc=['#a4493a','#4a6590','#7a4a38','#56704a'];
for(let i=0;i<6;i++){const z=-58+i*22;house(out,-28,z,Math.PI/2,i%3==1?'#c98a66':cs[i],rc[i%4],i%3==1);if(i!=1)house(out,28,z,-Math.PI/2,i%3==0?'#c98a66':cs[5-i],rc[(i+1)%4],i%3==0)
 for(const s of[-1,1]){tree(out,s*19,z+11,.85+rnd()*.3);lamp(out,s*8.6,z+4);const d=grp(out);pl(5,7,M('#cfc6ba'),s*19.5,.03,z-5.5);
 for(let k=0;k<5;k++)if(!(i==1&&s==1)){box(out,.16,2,.7,'#fff',s*17.2,1,z+1+k*1.3);}if(!(i==1&&s==1))box(out,.1,.22,7,'#fff',s*17.3,1.4,z+3.6)}}
for(let i=0;i<26;i++)tree(out,(i%2?1:-1)*(42+rnd()*26),-80+i*7,1+rnd()*.6);
for(let i=0;i<9;i++){const h=sph(out,30+rnd()*22,M(['#9aa765','#a8a86a','#8a9a60'][i%3]),-170+i*42,-14,-170-rnd()*25);h.castShadow=false}
hall(out,0,-96,0,'SCHOOL');hall(out,36,-36,-Math.PI/2,'TOWN HALL','#e0c7a0','#7a3040');
car(out,-4.2,-25,0,'#d8574a');car(out,20,36,-Math.PI/2,'#4f86b8');car(out,4.4,-52,Math.PI,'#f1b94a')}
// ===== interiors
function room(x,wall,floor,w=20,d=16){const g=grp(S,x,0,0);const f=new T.Mesh(new T.PlaneGeometry(w,d),mat(TX.wood(floor,2,1.6)));f.rotation.x=-Math.PI/2;f.receiveShadow=true;g.add(f);box(g,w,11,.4,mat(TX.siding(wall,2,.001)),0,5.5,-d/2);for(const s of[-1,1])box(g,.4,11,d,M(wall),s*w/2,5.5,0);box(g,w,.7,.2,'#fff',0,.35,-d/2+.3);return g}
const K=room(1000,'#ffe6b8','#b9794a');{for(let i=0;i<5;i++){if(i!=2){box(K,3.4,3,2.6,'#7fb3a6',-7.6+i*3.6,1.5,-6.4,.08);box(K,.9,.12,.1,'#eee',-7.6+i*3.6,2.4,-5.05)}if(i!=2)box(K,3.4,2.6,1.6,'#7fb3a6',-7.6+i*3.6,8.4,-7,.08)}box(K,18,.35,2.9,'#f4efe6',0,3.15,-6.4);win(K,-.4,6.6,-7.7,0,4,3);box(K,3.2,7.4,2.8,'#f2f5f7',8.1,3.7,-6.2,.2);box(K,.15,2,.2,'#999',6.9,4.6,-4.7)}
const KP=grp(K);{const cs=['#ff5d8f','#ffd34d','#54c6eb','#8ee26b','#b98cff'];const b=sign(KP,'SURPRISE!',9,1.9,'#ff5d8f','#fff',0,8.2,-5.2,'800 170px Montserrat');for(let i=0;i<10;i++){const x=(i<5?-8+i*.95:4.3+(i-5)*.95),y=6.2+rnd()*2.4,z=-4.4+rnd();sph(KP,.72,cs[i%5],x,y,z).scale.y=1.15;cyl(KP,.02,.02,4,'#fff',x,y-2.8,z,5)}cyl(KP,2,2,.25,'#fff',-5.3,2.7,-1.5,30);cyl(KP,.25,.5,2.6,'#ddd',-5.3,1.3,-1.5)}
const N=room(1100,'#8f86b8','#8a5a3c');{bed(N,-4.4,-3,'#5f78c8');win(N,3.8,6.4,-7.7,0,3.4,3.6);box(N,2,2.4,2,'#6b4128',.8,1.2,-6.4);cyl(N,.5,.8,1,new T.MeshBasicMaterial({color:'#ffe2a0'}),.8,3.6,-6.4);}
function bed(p,x,z,c){const g=grp(p,x,0,z);box(g,7,4.4,.5,'#6b4128',0,2.2,-4.6,.12);box(g,7,1.1,9.4,'#7c4d30',0,.75,0,.1);box(g,6.5,1,8.8,'#fff',0,1.7,0,.3);box(g,6.8,.7,6,c,0,2.1,1.5,.25);for(const s of[-1,1])box(g,2.7,.8,1.7,'#fff',s*1.6,2.5,-3.2,.3)}
const B=room(1200,'#a8d4e6','#c08a56');{bed(B,-4.6,-2.6,'#ffb13d');win(B,4,6.2,-7.7,0,4,4);for(const[x,c]of[[8,'#e84a5f'],[7.2,'#54c6eb']])box(B,.7,1.6,1.2,c,x,4.1,-7);box(B,5,.3,1.6,'#fff',7.4,3.2,-7);sign(B,'ROCKETS',3,2.1,'#27325c','#ffd34d',-.9,7.2,-7.75);const rg=cyl(B,3.4,3.4,.06,'#f2efe6',3,.03,1,36);cyl(B,2.4,2.4,.08,'#54a9c9',3,.03,1,36)}
// ===== cast
const hero=person(S,{shirt:'#f4b62f',stripe:'#2b9a94',pants:'#2f3f63',hair:'#6b3f22',style:'messy',hood:1,shoe:'#f5f2ea'});
const mom=person(S,{shirt:'#e8735f',inner:'#fff4e2',lapel:'#c9533f',pants:'#54607c',hair:'#8c3f23',style:'bun'});
const biz=person(S,{shirt:'#3c4a66',inner:'#fff',tie:'#d23b3b',pants:'#2d3750',hair:'#2a2223',skin:'#c98e62',glasses:1});
const pink=person(S,{shirt:'#f08bb0',skirt:'#8d5bb5',pants:'#e9b48c',hair:'#e8bf5a',style:'long',skin:'#f4c9a4'});
const guy=person(S,{shirt:'#3f8fd2',stripe:'#fff',pants:'#59503f',hair:'#c5622c',hat:'party',hc:'#ffd34d'});
const dad=person(S,{shirt:'#5e8f58',pants:'#4b3f38',hair:'#332622',skin:'#8d5a3b',style:'short'});
const wife=person(S,{shirt:'#b7a1e6',pants:'#9c86cf',hair:'#1f1a1e',style:'long',skin:'#a66f4a',shoe:'#fff'});
const mayor=person(S,{shirt:'#2a2833',inner:'#fff',tie:'#b3262e',pants:'#2a2833',hair:'#c9c6c4',style:'bald',stache:1,hat:'top',sash:'#e0b23a'});
const k1=person(S,{shirt:'#54b6a0',pants:'#374a3d',hair:'#1d1a1d',skin:'#b97f55'}),k2=person(S,{shirt:'#d95f76',skirt:'#39406a',pants:'#fff',hair:'#a8512a',style:'pony'}),k3=person(S,{shirt:'#7d6fd1',pants:'#3d3d46',hair:'#e0b45c',style:'messy',glasses:1});
const g1=person(S,{shirt:'#e0574f',pants:'#333a52',hair:'#222',skin:'#8d5a3b',hat:'party',hc:'#54c6eb'}),g2=person(S,{shirt:'#6bbf6a',skirt:'#e0a63a',pants:'#e9b48c',hair:'#7a3a22',style:'long',hat:'party',hc:'#ff5d8f'});
const old=person(S,{shirt:'#a5a08e',stripe:'#7a6f56',pants:'#5b5346',hair:'#eee',style:'bald',glasses:1});
const all=[hero,mom,biz,pink,guy,dad,wife,mayor,k1,k2,k3,g1,g2,old];
// ===== props
seed(99);const PR={};const pr=(n,o)=>(PR[n]=o);
pr('r1',rim(S,1.75));pr('r2',rim(S,1.75));pr('r3',rim(S,1.75,'#cfc6ba'));pr('rw',rim(S,2,'#b9794a',15,1));pr('rw2',rim(S,2,'#c08a56',15,1));const many=[];for(let i=0;i<11;i++)many.push(pr('m'+i,rim(S,1.7,[2,3,7,8].includes(i)?'#c9ad98':'#56545c',10)));
const trail=pr('trail',grp(S));for(let i=0;i<9;i++){const r=rim(trail,1.25,'#c9ad98',8);r.position.z=-i*1.7}
const b1=pr('b1',burst(S,20,'#c9ad98')),b2=pr('b2',burst(S,30,'#b9794a',13,.6)),b3=pr('b3',burst(S,30,'#c08a56',13,.6));
const ck=pr('ck',new T.Mesh(new T.PlaneGeometry(7,7),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:cracks()})));ck.rotation.x=-Math.PI/2;S.add(ck);
const cake=pr('cake',grp(S));cyl(cake,1,1,.7,'#fff3e4',0,.35,0,28);cyl(cake,.72,.72,.6,'#ff9fc0',0,1,0,28);for(let i=0;i<5;i++){cyl(cake,.05,.05,.4,'#54c6eb',Math.cos(i*1.26)*.45,1.5,Math.sin(i*1.26)*.45,6);sph(cake,.08,new T.MeshBasicMaterial({color:'#ffb52e'}),Math.cos(i*1.26)*.45,1.76,Math.sin(i*1.26)*.45)}
const scale=pr('scale',grp(S));box(scale,3.2,.4,2.6,'#eef1f4',0,.2,0,.12);cyl(scale,.12,.12,6.6,'#9aa0a8',-2,3.3,-.6);box(scale,3.6,1.7,.5,'#24262e',-2,7.2,-.6,.15);const rc=document.createElement('canvas');rc.width=512;rc.height=220;const rt=new T.CanvasTexture(rc);rt.colorSpace=T.SRGBColorSpace;const rp=new T.Mesh(new T.PlaneGeometry(3.2,1.4),new T.MeshBasicMaterial({map:rt,toneMapped:false}));rp.position.set(-2,7.2,-.33);scale.add(rp);let last='';const read=(s,c)=>{if(last==s+c)return;last=s+c;const g=rc.getContext('2d');g.fillStyle='#10131a';g.fillRect(0,0,512,220);g.fillStyle=c;g.font='800 130px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillText(s,256,116);rt.needsUpdate=true};
const clip=pr('clip',grp(S));box(clip,1.2,1.6,.1,'#9a6a3c',0,0,0,.04);box(clip,1,1.3,.04,'#fff',0,-.05,.07);
const crane=pr('crane',grp(S));{const y='#f2b420';box(crane,5,2,8,y,0,1.8,0,.2);box(crane,3,2.6,3,'#cfe3ea',0,4,1.8,.2);for(const a of[-1,1]){box(crane,1.1,1.6,9,'#2a2a2e',a*2.5,.8,0,.4)}const bm=grp(crane,0,3,-1);bm.rotation.x=.62;for(const a of[-.5,.5])for(const c of[-.5,.5])box(bm,.22,25,.22,y,a,12.5,c);for(let i=0;i<14;i++){const q=box(bm,.14,2,.14,y,(i%2?.5:-.5),1+i*1.75,.5);q.rotation.x=0;const e=box(bm,1.4,.14,.14,y,0,1+i*1.75,.5);e.rotation.z=i%2?.9:-.9}}
const hook=pr('hook',grp(S));cyl(hook,.06,.06,12,'#2a2a2e',0,6,0,8);box(hook,.8,.7,.5,'#f2b420',0,.2,0,.1);for(const s of[-1,1]){const c=cyl(hook,.05,.05,1.9,'#2a2a2e',s*.5,-.75,0,6);c.rotation.z=s*.6}
const bricks=pr('bricks',grp(S));for(let i=0;i<4;i++)box(bricks,1.5,.5,.75,i%2?'#b5553c':'#c2674a',(i%2?.08:-.08),i*.52,0,.05);
const leaves=pr('leaves',grp(S));for(let i=0;i<26;i++){const o=box(leaves,.42,.05,.28,['#e08a2e','#d4562e','#e8b83a','#7fae3f'][i%4]);o.userData.p=[rnd()*24,rnd()*9,rnd()*10-5,rnd()*9]}
const mailbox=pr('mail',grp(S));cyl(mailbox,.15,.15,2.6,'#8a6242',0,1.3,0);box(mailbox,1,.95,1.7,'#3f6fb5',0,2.9,0,.2);box(mailbox,.1,.7,.2,'#e84a5f',.56,3.4,-.2);
const put=(n,x,y,z,ry=0)=>{const o=PR[n];o.visible=true;o.position.set(x,y,z);if(n!='ck')o.rotation.y=ry;return o};
const C=(x,y,z,a,b,c,f=42)=>{cam.position.set(x,y,z);cam.fov=f;cam.updateProjectionMatrix();cam.lookAt(a,b,c)};
const word=(w,n=0)=>{const m=TM.words.filter(q=>q[0].toLowerCase()==w);return m[n]?m[n][1]:0};
const day=(on)=>{};
function lit(mode,x=0,z=0){if(mode=='day'){sun.color.set('#ffd6a0');sun.intensity=3.6;hemi.color.set('#cfe2ff');hemi.groundColor.set('#c2987a');hemi.intensity=1.7;fill.intensity=0;sun.position.set(x-34,42,z+36);ext(34)}
 else if(mode=='in'){sun.color.set('#ffe2bd');sun.intensity=2.2;hemi.color.set('#fff3e2');hemi.groundColor.set('#d0a27c');hemi.intensity=1.9;fill.color.set('#ffd9a8');fill.intensity=30;fill.position.set(x,9,3);sun.position.set(x+9,26,z+22);ext(16)}
 else if(mode=='dark'){sun.color.set('#8fa6ff');sun.intensity=1.5;hemi.color.set('#8f9ae0');hemi.groundColor.set('#5b4c70');hemi.intensity=1.25;fill.color.set('#ffb877');fill.intensity=42;fill.position.set(x+5,6,8);sun.position.set(x+8,22,z+20);ext(16)}
 else{sun.color.set('#a9b4ff');sun.intensity=1.3;hemi.color.set('#a7a9e6');hemi.groundColor.set('#8a7088');hemi.intensity=2.1;fill.color.set('#ffc98c');fill.intensity=230;fill.position.set(x+4,7,9);sun.position.set(x+10,24,z+20);ext(16)}
 sun.target.position.set(x,0,z)}
function ext(e){const c=sun.shadow.camera;c.left=c.bottom=-e;c.right=c.top=e;c.near=1;c.far=150;c.updateProjectionMatrix()}

// ===== extra cast, rooms and props shared by every episode
const pa=person(S,{shirt:'#4f7fae',stripe:'#dfe8ef',pants:'#4a4237',hair:'#5b3a22',style:'short'});all.push(pa);
const teach=person(S,{shirt:'#8a5a9c',skirt:'#3f3550',pants:'#e0b08a',hair:'#4a3428',style:'bun',glasses:1,skin:'#d9a47a'});all.push(teach);
const CL=room(1300,'#f3e6c4','#c99660');{box(CL,11,5,.3,'#6b4128',0,6,-7.7,.05);box(CL,10.4,4.4,.1,'#2f5d4a',0,6,-7.5);sign(CL,'TEST TODAY',7,1.5,'#2f5d4a','#f4f1e4',0,6.6,-7.4,'700 130px Montserrat');for(let i=0;i<3;i++)for(let r=0;r<2;r++){const x=-5+i*5,z=-2.6+r*5.2;if(r==0||i!=1)desk(CL,x,z)}win(CL,-9.7,6,0,Math.PI/2,4,4)}
function desk(p,x,z){const g=grp(p,x,0,z);box(g,3.6,.3,2.1,'#d9a860',0,2.75,0,.08);for(const a of[-1,1])for(const b of[-1,1])cyl(g,.09,.09,2.7,'#6d7178',a*1.5,1.35,b*.8,8);return g}
const HL=room(1400,'#9c93c4','#7d5236',14,14);{box(HL,5,8.2,.3,'#f1ece2',0,4.1,-6.7,.05);box(HL,4.2,7.7,.4,'#7b4a30',0,3.85,-6.6,.06);for(const y of[2.1,5.6])box(HL,3,2.6,.1,'#8d5839',0,y,-6.37,.04);sph(HL,.2,'#ffd34d',1.6,3.7,-6.2)}
const glow=pr('glow',new T.Mesh(new T.PlaneGeometry(4.2,.22),new T.MeshBasicMaterial({color:'#dfe9ff',toneMapped:false})));S.add(glow);
const ROOMS={kitchen:K,night:N,bedroom:B,classroom:CL,hall:HL};
const loaf=pr('loaf',grp(S));cyl(loaf,1.5,1.5,.15,'#fff',0,.08,0,30);box(loaf,1.9,.8,1.1,'#8a4b2c',0,.5,0,.2);box(loaf,1.7,.16,.9,'#c23b2a',0,.92,0,.08);
const table=pr('table',grp(S));cyl(table,2.5,2.5,.25,'#c98f56',0,2.7,0,34);cyl(table,.3,.6,2.6,'#8f5f38',0,1.3,0);
const paper=pr('paper',new T.Mesh(new T.PlaneGeometry(1.5,1.9),new T.MeshLambertMaterial({side:T.DoubleSide,map:TX_(256,320,g=>{g.fillStyle='#fffdf4';g.fillRect(0,0,256,320);g.fillStyle='#8aa0c0';for(let i=0;i<9;i++)g.fillRect(24,70+i*26,150+(i*37)%60,7);g.fillStyle='#d23b3b';g.font='800 60px Montserrat';g.fillText('F',190,60)})})));S.add(paper);
const water=pr('water',new T.Mesh(new T.BoxGeometry(19.4,1,15.6),new T.MeshLambertMaterial({color:'#4fa8dd',transparent:true,opacity:.62,depthWrite:false})));S.add(water);
const umb=pr('umb',grp(S));cyl(umb,.07,.07,4,'#3a3a40',0,0,0,8);{const c=new T.Mesh(new T.SphereGeometry(2,18,8,0,7,0,1.15),new T.MeshLambertMaterial({color:'#d23b3b',side:T.DoubleSide}));c.position.y=.6;c.scale.y=.8;c.castShadow=true;umb.add(c)}
const puddle=pr('puddle',new T.Mesh(new T.CircleGeometry(1,40),new T.MeshLambertMaterial({color:'#7fb6da',transparent:true,opacity:.75,depthWrite:false})));puddle.rotation.x=-Math.PI/2;S.add(puddle);
// rain clouds: rain(i,x,y,z,t,{s:size,d:darkness 0..1,n:drops 0..1,bolt:0..1,floor})
const clouds=[];for(let i=0;i<7;i++){const g=pr('cloud'+i,grp(S)),m=new T.MeshLambertMaterial({color:'#b9c0cc'});g.m=m;for(const[x,y,z,r]of[[0,0,0,1.15],[-1.2,-.15,.1,.85],[1.25,-.1,0,.9],[-.5,.6,-.1,.85],[.6,.55,.1,.8],[2,-.3,.1,.5],[-1.95,-.3,0,.5],[0,-.2,.75,.8]]){const o=sph(g,r,m,x,y,z);o.receiveShadow=false}
 g.r=grp(S);PR['rain'+i]=g.r;g.dr=[];const dm=new T.MeshBasicMaterial({color:'#a9d8ff',transparent:true,opacity:.85});for(let k=0;k<46;k++){const o=box(g.r,.07,.55,.07,dm);o.castShadow=false;g.dr.push([o,(rnd()-.5)*3.6,rnd(),(rnd()-.5)*1.9])}
 const s=new T.Shape();s.moveTo(.1,0);s.lineTo(-.75,-2.1);s.lineTo(-.05,-2);s.lineTo(-.5,-4.2);s.lineTo(.8,-1.5);s.lineTo(.15,-1.6);s.lineTo(.75,0);g.bolt=new T.Mesh(new T.ShapeGeometry(s),new T.MeshBasicMaterial({color:'#fff27a',side:T.DoubleSide,toneMapped:false,fog:false}));g.bolt.position.set(0,-.7,1);g.add(g.bolt);clouds.push(g)}
function rain(i,x,y,z,t,o={}){const{s=1,d=.3,n=1,bolt=0,floor=0}=o,g=clouds[i];if(s<=.01)return;g.visible=true;g.position.set(x,y+Math.sin(t*2+i)*.08,z);g.scale.setScalar(s);g.m.color.set('#cfd6e0').lerp(new T.Color('#4a4f60'),d);g.bolt.visible=bolt>0;g.r.visible=n>0;g.r.position.set(x,0,z);const H=y-.8*s-floor;g.dr.forEach(([q,a,b,c],k)=>{q.visible=k<46*n;const f=(b+t*1.9)%1;q.position.set(a*s,floor+H*(1-f)+.2,c*s)})}
let flash=0;const zap=(u,at,len=.4)=>{const k=u-at;if(k>=0&&k<len){const v=Math.pow(1-k/len,1.5)*Math.min(1,k/.05+.3);flash=Math.max(flash,v*.5);return v}return 0};
const at=(w,n=0)=>{const m=TM.words.filter(q=>q[0].toLowerCase()==w.toLowerCase());return m[n]?m[n][1]:0};
let EP;
let this_;const O=document.createElement('canvas');O.width=W;O.height=H;document.body.append(O);const g=O.getContext('2d',{willReadFrequently:false}),sm=document.createElement('canvas');sm.width=135;sm.height=240;const sg=sm.getContext('2d');
const vg=g.createRadialGradient(W/2,H*.48,H*.32,W/2,H*.5,H*.68);vg.addColorStop(0,'rgba(40,15,5,0)');vg.addColorStop(1,'rgba(40,15,5,.36)');
window.frame=(t,q=.93)=>{this_=TM.shots.find(s=>t<s.b)||TM.shots.at(-1);const u=t-this_.a;for(const p of all)p.root.visible=false;for(const k in PR)PR[k].visible=false;cake.rotation.z=0;bricks.rotation.z=0;
 const set=EP.sets[this_.id]||'out';flash=0;out.visible=sky.visible=set=='out';for(const k in ROOMS)ROOMS[k].visible=k==set;KP.visible=false;S.background=new T.Color('#2a1d18');
 EP.shots[this_.id](u,t,this_);sky.position.copy(cam.position);R.render(S,cam);
 g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(R.domElement,0,0);sg.filter='blur(4px) brightness(.9)';sg.drawImage(R.domElement,0,0,135,240);g.globalCompositeOperation='screen';g.globalAlpha=.2;g.imageSmoothingQuality='high';g.drawImage(sm,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle=vg;g.fillRect(0,0,W,H);if(flash>0){g.fillStyle=`rgba(235,242,255,${Math.min(.85,flash)})`;g.fillRect(0,0,W,H)}
 const i=TM.words.findIndex((w,j)=>t>=w[1]-.02&&t<Math.min(TM.words[j+1]?.[1]-.02||99,w[2]+.35));if(i>=0){const w=TM.words[i],k=.82+.18*back((t-w[1]+.03)/.1);g.save();g.translate(W/2,H*.665);g.scale(k,k);g.font='800 96px Montserrat';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=20;g.strokeStyle='#000';g.strokeText(w[0],0,0);g.fillStyle='#fff';g.fillText(w[0],0,0);g.restore()}
 return O.toDataURL('image/jpeg',q)};


const API={cam,rim,T,TX,M,mat,box,cyl,sph,grp,sign,person,house,tree,lamp,hall,car,burst,win,rnd,cl,lerp,ss,back,S,out,ROOMS,KP,PR,put,C,lit,rain,zap,at,TM,cast:{hero,mom,pa,teach,biz,pink,guy,dad,wife,mayor,k1,k2,k3,g1,g2,old},all,b1,b2,b3,trail,many,cake,scale,read,leaves,desk};
EP=(await import(Q+'/shots.js')).default(API);window.ready=1;
