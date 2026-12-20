"""python3 make.py EP voice | still | sheet | render | join   (see GUIDE.md)"""
import sys,json,re,os,shutil,subprocess as sp,difflib,numpy as np
if os.name=="nt" and not sys.flags.utf8_mode:sys.exit(sp.call([sys.executable,"-X","utf8",*sys.argv]))
H=os.path.dirname(os.path.abspath(__file__));os.chdir(H);ep,cmd=sys.argv[1:3];E=f'episodes/{ep}';W=f'work/{ep}';os.makedirs(W,exist_ok=True);J=json.load(open(E+'/script.json'))
# voices: sid = stock voice, up = pitch, fx = robot|radio|ghost|cave, col = caption colour. Any of them can narrate: "narrator":"zoe" in script.json
VO={'hero':dict(sid=5,speed=1.0,up=1.3),'mom':dict(sid=0,speed=1.08),'dad':dict(sid=7,speed=1.0),'girl':dict(sid=1,speed=1.1),'old':dict(sid=9,speed=.95),'mayor':dict(sid=6,speed=1.0),'monster':dict(sid=9,speed=1.15,up=.86),
'zoe':dict(sid=3,speed=1.05,up=1.12),'teen':dict(sid=8,speed=1.02,up=1.16),'calm':dict(sid=7,speed=.98,up=1.05),'lady':dict(sid=2,speed=1.0),'deep':dict(sid=6,speed=.98),'kid':dict(sid=3,speed=.95,up=1.32),'tiny':dict(sid=3,speed=.8,up=1.6),'goose':dict(sid=8,speed=.82,up=1.62),'granny':dict(sid=4,speed=.88,up=.96),'giant':dict(sid=9,speed=1.25,up=.74),'robot':dict(sid=8,speed=.96,up=1.1,fx='robot'),'radio':dict(sid=6,speed=1.06,fx='radio'),'ghost':dict(sid=2,speed=.9,up=1.08,fx='ghost'),'queen':dict(sid=0,speed=.98,up=.97),'pirate':dict(sid=9,speed=1.05,up=1.04),'nico':dict(sid=5,speed=.98,up=1.4),'pickle':dict(sid=1,speed=.84,up=1.4),'baron':dict(sid=9,speed=1.0,up=.82),'alien':dict(sid=3,speed=.85,up=1.45,fx='robot'),'clive':dict(sid=7,speed=1.12,up=.84),'bigmom':dict(sid=0,speed=1.12,up=.8,fx='cave'),'thing':dict(sid=9,speed=1.2,up=.72,fx='cave')}
COL={'clive':'#ffb98a','bigmom':'#7df3ff','thing':'#7df3ff','pickle':'#ffe14d','baron':'#d9a0ff','mom':'#ffb3c7','dad':'#a9e08a','girl':'#ffc2e2','old':'#ffe2a0','mayor':'#ffd34d','monster':'#c9a8ff','zoe':'#ff9fd0','teen':'#9fe8ff','calm':'#bfe3ff','lady':'#ffc9a0','deep':'#ffb05c','kid':'#b6f28a','tiny':'#b6f28a','goose':'#ffd34d','granny':'#e7c4ff','giant':'#ff9a7a','robot':'#7df3ff','radio':'#ffe14d','ghost':'#d5dcff','queen':'#e9a8ff','pirate':'#ffa27a','alien':'#a6ff8f','hero':'#fff3b0'}
def effect(w,k,SR):
    from scipy.signal import butter,sosfilt
    t=np.arange(len(w))/SR
    if k=='robot':d=int(.007*SR);e=np.concatenate([np.zeros(d),w[:-d]]);return (.55*w*(1+.6*np.sign(np.sin(2*np.pi*62*t)))/1.2+.5*e).astype(np.float32)
    if k=='radio':return np.tanh(sosfilt(butter(3,[420,3200],'band',fs=SR,output='sos'),w)*4).astype(np.float32)*.4
    if k in('ghost','cave'):
        n=int(.55*SR);x=np.concatenate([w,np.zeros(n,np.float32)])
        for j,g in((.09,.35),(.19,.25),(.31,.17),(.45,.1)):d=int(j*SR);x[d:d+len(w)]+=w*g*(1 if k=='cave' else 1.25)
        return x.astype(np.float32)
    return w
nz=lambda s:re.sub(r"[^a-z0-9']","",s.lower())
def voice():
    from st import gen,SR;from asr import words as asr;import soundfile as sf;from scipy.signal import resample_poly
    def take(t,o):
        best=None;L=t.split()
        for _ in range(4):
            w=resample_poly(gen(t,o['sid'],o['speed']*J.get('speed',1),16),100,int(o.get('up',1)*100)).astype(np.float32);a=np.abs(w);i=np.where(a>.015*a.max())[0];w=w[max(0,i[0]-400):i[-1]+1500];sf.write(W+'/l.wav',w,SR);r=asr(W+'/l.wav')
            m=difflib.SequenceMatcher(None,[nz(x) for x in L],[nz(x[0]) for x in r],autojunk=False);hit={b.a+j:r[b.b+j] for b in m.get_matching_blocks() for j in range(b.size)};sc=len(hit)/len(L)
            if best is None or sc>best[0]:best=(sc,w,hit,' '.join(x[0] for x in r))
            if sc==1:break
        sc,w,hit,h=best;d=len(w)/SR;st=[hit[i][1] if i in hit else None for i in range(len(L))];st[0]=0
        for i in range(len(L)):
            if st[i] is None:
                j=next((q for q in range(i,len(L)) if st[q] is not None),None);e=st[j] if j else d;st[i]=st[i-1]+(e-st[i-1])/((j or len(L))-i+1)
        for i in range(1,len(L)):st[i]=max(st[i],st[i-1]+.05)
        print('OK ' if sc>.85 else 'CHECK',round(sc,2),round(d,2),h,flush=True);return w*.09/np.sqrt((w[np.abs(w)>.01]**2).mean()),st+[d]
    t=.12;buf=[np.zeros(int(t*SR),np.float32)];wd=[];sh=[]
    for s in J['shots']:
        a=t
        for l in s['lines']:
            nr=J.get('narrator','hero');wh=l.get('who',nr);o=dict(VO[wh]);o['speed']*=l.get('sp',1);w,st=take(l['t'],o);w=effect(w,o.get('fx'),SR);w=w*.09/np.sqrt((w[np.abs(w)>.01]**2).mean());c=[COL[wh]] if wh!=nr else [];c=[l.get('col',COL[wh]),l['big']] if l.get('big') else c;wd+=[[re.sub(r'[",.!?]','',x),round(t+st[i],3),round(t+st[i+1],3)]+c for i,x in enumerate(l['t'].split())];g=int(l.get('gap',.1)*SR);buf+=[w,np.zeros(g,np.float32)];t+=(len(w)+g)/SR
        sh.append({'id':s['id'],'a':round(a,3) if sh else 0})
    for i,s in enumerate(sh):s['b']=sh[i+1]['a'] if i+1<len(sh) else round(t+J.get('tail',1.3),3)
    v=np.concatenate(buf);sf.write(W+'/vo.wav',v,SR);n=int(sh[-1]['b']*30)+2;e=np.array([np.sqrt((v[int(i*SR/30):int((i+1)*SR/30)]**2).mean()) if int((i+1)*SR/30)<len(v) else 0 for i in range(n)]);q=np.percentile(e[e>.005],[25,55,85]);env=''.join(str(int((x>.008)*1*sum([x>q[0]*.5,x>q[1],x>q[2]]))) for x in e);json.dump({'shots':sh,'words':wd,'dur':sh[-1]['b'],'env':env,'cap':J.get('cap'),'pop':[x.lower() for x in J.get('pop',[])]},open(E+'/timing.json','w'));print('total',sh[-1]['b'],'s');[print(' ',s['id'],s['a'],'len',round(s['b']-s['a'],2)) for s in sh]
def mix():
    import soundfile as sf;from scipy.signal import resample_poly,butter,sosfilt;from lofi import make
    SR=48000;T=json.load(open(E+'/timing.json'));n=int(T['dur']*SR);rng=np.random.default_rng(int(ep));S={s['id']:s['a'] for s in T['shots']};v=resample_poly(sf.read(W+'/vo.wav')[0],160,147)[:n];v=np.pad(v,(0,n-len(v)));v/=np.abs(v).max()
    f=lambda x,c,k='low':sosfilt(butter(2,c,k,fs=SR,output='sos'),x);tt=lambda d:np.arange(int(d*SR))/SR;N=lambda t:rng.normal(size=len(t))
    def when(x):
        if x[0]=='@':
            q=x[1:].split(':');o=0
            if '+' in q[-1]:q[-1],o=q[-1].split('+')
            return [w[1] for w in T['words'] if w[0].lower()==q[0].lower()][int(q[1]) if len(q)>1 else 0]+float(o)
        a,_,b=x.partition('+');return S[a]+float(b or 0)
    def thud():t=tt(.7);return 1.1*np.sin(2*np.pi*(45*t+9*(1-np.exp(-t*18))))*np.exp(-t*8)+1.6*f(N(t),1400)*np.exp(-t*13)
    def crack():
        x=np.zeros(int(.6*SR))
        for _ in range(16):j=int(rng.random()**2*.45*SR);m=960;x[j:j+m]+=rng.normal(size=m)*np.exp(-np.arange(m)/150)*rng.random()*.6
        return x
    def whoosh(d=.35):t=tt(d);x=N(t);return (f(x,2500)-f(x,400))*np.sin(np.pi*t/d)**2
    def pop():t=tt(.14);return .8*np.sin(2*np.pi*(380*t+1800*t*t))*np.exp(-t*24)
    def beep(h=1100):t=tt(.09);return .3*np.sin(2*np.pi*h*t)*np.minimum(1,(.09-t)*80)
    def ding():t=tt(1.2);return .35*sum(np.sin(2*np.pi*h*t)*np.exp(-t*k) for h,k in((1320,4),(2640,7),(3960,11)))
    def rain(d=2,_=0):t=tt(d);x=f(N(t),5200)-f(N(t),900)*.3;return .3*x*np.minimum(1,t*8)*np.clip((d-t)*5,0,1)
    def thunder():t=tt(2.2);return 2.2*f(N(t),220)*np.exp(-t*1.7)*(1+.6*np.sin(17*t)*np.sin(5.3*t))+.9*f(N(t),3000)*np.exp(-t*14)
    def splash():t=tt(.8);return .9*(f(N(t),3800)-f(N(t),500)*.5)*np.exp(-t*6)*np.minimum(1,t*60)
    def bubble():
        x=np.zeros(int(1.6*SR))
        for k in range(12):j=int(rng.random()*1.4*SR);t=tt(.07);y=.3*np.sin(2*np.pi*((300+rng.random()*400)*t+2600*t*t))*np.exp(-t*30);x[j:j+len(y)]+=y
        return x
    def creak():t=tt(.7);return .25*np.sign(np.sin(2*np.pi*(70*t+35*np.sin(3*t))))*np.sin(2*np.pi*(420*t+60*np.sin(5*t)))*np.sin(np.pi*t/.7)
    def tick():t=tt(.03);return .5*f(N(t),5000,'high')*np.exp(-t*160)
    def step():t=tt(.12);return .5*f(N(t),700)*np.exp(-t*38)
    def boom():t=tt(1.6);return .9*np.sin(2*np.pi*(62*t-9*t*t))*np.exp(-t*1.8)
    def riser(d=1.2):t=tt(d);return .25*np.sin(2*np.pi*(180*t+220*t*t))*(t/d)**2+.25*f(N(t),2500)*(t/d)**2
    def honk(p=1):t=tt(.32);f0=(430+90*np.sin(np.pi*t/.32))*p;h=2*np.pi*np.cumsum(f0)/SR;return .5*f(np.tanh(3*np.sin(h)+1.5*np.sin(2*h+.6)),2600)*np.minimum(1,t*60)*np.clip((.32-t)*14,0,1)
    def boing():t=tt(.6);return .5*np.sin(2*np.pi*np.cumsum(170+260*np.abs(np.sin(2*np.pi*(9*t-5*t*t))))/SR)*np.exp(-t*5)
    def sparkle():
        x=np.zeros(int(1.3*SR))
        for k in range(9):j=int(k*.07*SR);t=tt(.5);y=.16*np.sin(2*np.pi*(1400*2**([0,2,4,7,9,12,14,16,19][k]/12))*t)*np.exp(-t*9);x[j:j+len(y)]+=y
        return x
    def wahwah():
        x=np.zeros(int(1.9*SR))
        for k,m in enumerate([58,57,56,55]):
            d=.34 if k<3 else .8;t=tt(d);h=440*2**((m-69)/12);y=.3*f(np.sign(np.sin(2*np.pi*h*t+.5*np.sin(2*np.pi*5*t)*(k==3))),900+500*0)*np.minimum(1,t*40)*np.clip((d-t)*9,0,1);j=int(k*.36*SR);x[j:j+len(y)]+=y
        return x
    def drumroll(d=1.5):t=tt(d);return .55*f(N(t),2600)*(.55+.45*np.sign(np.sin(2*np.pi*21*t)))*(.3+.7*t/d)
    def cheer(d=1.6):t=tt(d);return .4*(f(N(t),2600)-f(N(t),500))*np.minimum(1,t*5)*np.clip((d-t)*2.5,0,1)*(1+.4*np.sin(2*np.pi*6*t))
    def gong():t=tt(2.2);return .3*sum(np.sin(2*np.pi*h*t+.3*np.sin(2*np.pi*3*t))*np.exp(-t*k) for h,k in((98,1.1),(147,1.5),(211,2),(338,3)))
    def knock():
        x=np.zeros(int(.7*SR))
        for k in range(3):j=int(k*.2*SR);t=tt(.12);y=(1.1*np.sin(2*np.pi*150*t)+f(N(t),1500))*np.exp(-t*40);x[j:j+len(y)]+=y
        return x
    def inhale(d=.5):t=tt(d);x=N(t);return .8*(f(x,3200)-f(x,900))*(t/d)**1.6
    def sneeze():t=tt(.7);x=N(t);return 1.5*(f(x,4200)-f(x,500)*.6)*np.exp(-t*9)*np.minimum(1,t*90)+.7*np.sin(2*np.pi*(210*t-120*t*t))*np.exp(-t*11)
    def megasneeze():
        t=tt(2.6);x=N(t);return 2*(f(x,3000)-f(x,200)*.3)*np.exp(-t*1.9)*np.minimum(1,t*60)+1.6*np.sin(2*np.pi*(58*t-7*t*t))*np.exp(-t*1.6)
    def stamp():t=tt(.25);return 1.2*np.sin(2*np.pi*95*t)*np.exp(-t*26)+.8*f(N(t),2200)*np.exp(-t*50)
    def quack():
        x=np.zeros(int(.5*SR))
        for j in(0,.2):t=tt(.15);h=2*np.pi*np.cumsum(330+130*np.sin(np.pi*t/.15))/SR;y=.4*f(np.tanh(4*np.sin(h)),2400)*np.sin(np.pi*t/.15);k=int(j*SR);x[k:k+len(y)]+=y
        return x
    def scratch():t=tt(.5);return .7*(f(N(t),3500)-f(N(t),600))*np.abs(np.sin(2*np.pi*(5*t+9*t*t)))*np.exp(-t*3)
    def laser():t=tt(.35);return .35*np.sin(2*np.pi*(1900*t-2300*t*t))*np.exp(-t*7)
    def magic():return np.pad(sparkle(),(0,int(.1*SR)))+np.pad(riser(.8),(0,int(.6*SR)))*.5
    def breath(d=2.6):t=tt(d);x=N(t);return 2.2*(f(x,420)-f(x,90)*.6)*np.where(t<d*.45,np.sin(np.pi*t/(d*.45))**2,0)+2.8*f(x,260)*np.where(t>=d*.5,np.sin(np.pi*(t-d*.5)/(d*.5))**2,0)
    def alarm(d=.75):t=tt(d);k=(t*22)%1;return .3*sum(np.sin(2*np.pi*h*t) for h in(1850,2210,3120))*np.exp(-k*3.2)*np.clip((d-t)*25,0,1)
    def crow():
        # cock-a-doodle-doo: a buzzy tone through moving vowel formants
        P=[(0,.13,520,700,0),(.17,.1,640,760,0),(.3,.24,720,1010,1),(.57,.16,980,860,1),(.75,1.0,900,1180,2)];x=np.zeros(int(2.0*SR))
        for a,d,p,q,k in P:
            t=tt(d);u=t/d;h=p+(q-p)*np.sin(np.pi*np.minimum(1,u*1.15)/2);h=h*np.where((k==2)&(u>.6),1-.45*(u-.6)/.4*1.0,1)+14*np.sin(2*np.pi*27*t);ph=2*np.pi*np.cumsum(h)/SR;s=np.sin(ph)+.65*np.sin(2*ph)+.5*np.sin(3*ph)+.32*np.sin(4*ph)+.2*np.sin(5*ph)+.12*N(t);s=np.tanh(1.5*s);c=1500 if k<2 else 1150;s=.45*s+1.1*(f(s,c*1.5)-f(s,c*.6));y=s*np.minimum(1,t*55)*np.clip((d-t)*(14 if k<2 else 5),0,1);j=int(a*SR);x[j:j+len(y)]+=.5*y
        for dl,gn in((.16,.3),(.31,.18)):q=int(dl*SR);x[q:]+=x[:-q]*gn
        return x
    F=dict(breath=breath,alarm=alarm,crow=crow,inhale=inhale,sneeze=sneeze,megasneeze=megasneeze,stamp=stamp,quack=quack,scratch=scratch,honk=honk,boing=boing,sparkle=sparkle,fail=wahwah,drumroll=drumroll,cheer=cheer,gong=gong,knock=knock,laser=laser,magic=magic,thud=thud,crack=crack,whoosh=whoosh,pop=pop,beep=beep,ding=ding,rain=rain,thunder=thunder,splash=splash,bubble=bubble,creak=creak,tick=tick,step=step,boom=boom,riser=riser);fx=np.zeros(n+4*SR)
    def add(x,t,a):
        i=int(max(0,t)*SR)
        if i<n:x=x[:len(fx)-i];fx[i:i+len(x)]+=a*x
    for s in T['shots'][1:]:add(whoosh(.28),s['a']-.14,.22)
    for c in J['sfx']:
        if c[0] in('rain','whoosh','beep','riser','drumroll','cheer','inhale') and len(c)>3:add(F[c[0]](c[2]),when(c[1]),c[3])
        else:add(F[c[0]](),when(c[1]),c[2] if len(c)>2 else 1)
    add(boom(),T['dur']-1.35,.7);tw=when('@'+J['twist'])-.05;mus=make(T['dur'],tw,T['dur']-1.3,mood=J.get('music','lofi'),seed=int(ep));mus=np.pad(mus[:n],(0,max(0,n-len(mus))));tm=np.arange(n)/SR;ramp=lambda a,b,f=.12:np.clip((tm-a)/f,0,1)*np.clip((b-tm)/f+1,0,1)
    for m2,a,b in J.get('music2',[]):
        a,b=when(a),when(b);x2=make(T['dur'],b+9,b,mood=m2,seed=int(ep)+1);x2=np.pad(x2[:n],(0,max(0,n-len(x2))));g=ramp(a,b,.3);mus=mus/np.abs(mus).max()*(1-g)+x2/np.abs(x2).max()*g
    for a,b in J.get('mute',[]):mus=mus*(1-ramp(when(a),when(b),.08))
    env=np.convolve(np.abs(v)[::480],np.ones(25)/25,'same');env=np.interp(np.arange(n),np.arange(len(env))*480,env)
    vr=np.sqrt((v[np.abs(v)>.01]**2).mean())*.85;k=int(tw*SR);mus*=vr*10**(-10.5/20)/np.sqrt((mus[k:k+8*SR]**2).mean());hp=sosfilt(butter(2,85,'high',fs=SR,output='sos'),v);pres=sosfilt(butter(1,[2600,6500],'band',fs=SR,output='sos'),hp);warm=sosfilt(butter(1,[140,320],'band',fs=SR,output='sos'),hp);v=hp+.42*pres+.18*warm;e2=np.sqrt(np.convolve(v[::48]**2,np.ones(20)/20,'same'));e2=np.interp(np.arange(n),np.arange(len(e2))*48,e2);v=v*np.minimum(1,(np.maximum(e2,1e-4)/.16)**-.38);v/=np.abs(v).max();d=int(.016*SR);room=np.zeros(n);
    for dl,gn in((.011,.10),(.019,.08),(.031,.055),(.047,.035)):q=int(dl*SR);room[q:]+=v[:-q]*gn
    v=v+f(room,4200);v/=np.abs(v).max();x=v*.85+mus*(1-.3*np.clip(env/.08,0,1))+np.tanh(fx[:n])*.3;m=SR//4;x[-m:]*=np.linspace(1,0,m);x=np.tanh(x*1.1)/1.05;sf.write(W+'/mix.wav',np.stack([x,x],1),SR)
def FF():
    f=os.environ.get('FFMPEG') or shutil.which('ffmpeg')
    if not f:import imageio_ffmpeg;f=imageio_ffmpeg.get_ffmpeg_exe()
    os.environ['FFMPEG']=f;return f
def grid(fs,out,w=210,cols=9):
    from PIL import Image
    I=[Image.open(f) for f in fs];h=round(w*I[0].height/I[0].width);o=Image.new('RGB',(cols*(w+6),-(-len(I)//cols)*(h+6)),'white')
    for i,m in enumerate(I):o.paste(m.convert('RGB').resize((w,h)),(i%cols*(w+6)+3,i//cols*(h+6)+3))
    o.save(out,quality=88)
FF()
def node(*a):sp.run(['node','run.mjs',ep,*map(str,a)],check=True)
T=lambda:json.load(open(E+'/timing.json'))
if cmd=='voice':voice()
elif cmd in('still','sheet'):
    ts=sys.argv[3:] or [round(s['a']+(s['b']-s['a'])*q,2) for s in T()['shots'] for q in(.3,.88)];node('still',*ts);grid([f'{W}/s_{t}.jpg' for t in ts],W+'/sheet.jpg');print(W+'/sheet.jpg')
elif cmd=='render':
    n=round(T()['dur']*30);h=n//2;[os.path.exists(f'{W}/{x}.mp4') and os.remove(f'{W}/{x}.mp4') for x in'ab'];P=[sp.Popen(['node','run.mjs',ep,'video',str(a),str(b),f'{W}/{o}.mp4']) for a,b,o in((0,h,'a'),(h,n,'b'))];sys.exit(max(p.wait() for p in P))
elif cmd=='join':
    mix();open(W+'/l.txt','w').write('file a.mp4\nfile b.mp4\n');o=f'{W}/{ep}.mp4';ff=[FF(),'-y','-loglevel','error'];sp.run([*ff,'-f','concat','-safe','0','-i',W+'/l.txt','-i',W+'/mix.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',o],check=True);sp.run([*ff,'-i',o,'-c:v','libx264','-preset','medium','-crf','24','-maxrate','4M','-bufsize','8M','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',f'{W}/{ep}_small.mp4'],check=True);print(o,round(os.path.getsize(o)/1e6,1),'MB, small copy',round(os.path.getsize(f'{W}/{ep}_small.mp4')/1e6,1),'MB');sp.run([*ff,'-i',o,'-vn',W+'/f.wav'],check=True)
    from asr import words;print('HEARD:',' '.join(w[0] for w in words(W+'/f.wav')))
elif cmd=='all':
    me=[sys.executable,'-X','utf8',os.path.join(H,'make.py'),ep]
    for c in('voice','sheet','render','join'):
        print('\n== '+c,flush=True);x=sp.call(me+[c])
        if x:sys.exit(x)
