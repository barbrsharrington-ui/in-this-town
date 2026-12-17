"""python3 make.py EP voice | still | sheet | render | join   (see GUIDE.md)"""
import sys,json,re,os,subprocess as sp,difflib,numpy as np
H=os.path.dirname(os.path.abspath(__file__));os.chdir(H);ep,cmd=sys.argv[1:3];E=f'episodes/{ep}';W=f'work/{ep}';os.makedirs(W,exist_ok=True);J=json.load(open(E+'/script.json'))
VO={'hero':dict(sid=5,speed=1.0,up=1.3),'mom':dict(sid=0,speed=1.08),'dad':dict(sid=7,speed=1.0),'girl':dict(sid=1,speed=1.1),'old':dict(sid=9,speed=.95),'mayor':dict(sid=6,speed=1.0),'monster':dict(sid=9,speed=1.15,up=.86)}
nz=lambda s:re.sub(r"[^a-z0-9']","",s.lower())
def voice():
    from st import gen,SR;from asr import words as asr;import soundfile as sf;from scipy.signal import resample_poly
    def take(t,o):
        best=None;L=t.split()
        for _ in range(4):
            w=resample_poly(gen(t,o['sid'],o['speed']*J.get('speed',1),16),100,int(o.get('up',1)*100)).astype(np.float32);a=np.abs(w);i=np.where(a>.015*a.max())[0];w=w[max(0,i[0]-400):i[-1]+1500];sf.write('/tmp/l.wav',w,SR);r=asr('/tmp/l.wav')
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
            w,st=take(l['t'],VO[l.get('who','hero')]);wd+=[[re.sub(r'[",.!?]','',x),round(t+st[i],3),round(t+st[i+1],3)] for i,x in enumerate(l['t'].split())];g=int(l.get('gap',.1)*SR);buf+=[w,np.zeros(g,np.float32)];t+=(len(w)+g)/SR
        sh.append({'id':s['id'],'a':round(a,3) if sh else 0})
    for i,s in enumerate(sh):s['b']=sh[i+1]['a'] if i+1<len(sh) else round(t+J.get('tail',1.3),3)
    sf.write(W+'/vo.wav',np.concatenate(buf),SR);json.dump({'shots':sh,'words':wd,'dur':sh[-1]['b']},open(E+'/timing.json','w'));print('total',sh[-1]['b'],'s');[print(' ',s['id'],s['a'],'len',round(s['b']-s['a'],2)) for s in sh]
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
    F=dict(thud=thud,crack=crack,whoosh=whoosh,pop=pop,beep=beep,ding=ding,rain=rain,thunder=thunder,splash=splash,bubble=bubble,creak=creak,tick=tick,step=step,boom=boom,riser=riser);fx=np.zeros(n+4*SR)
    def add(x,t,a):
        i=int(max(0,t)*SR)
        if i<n:x=x[:len(fx)-i];fx[i:i+len(x)]+=a*x
    for s in T['shots'][1:]:add(whoosh(.28),s['a']-.14,.22)
    for c in J['sfx']:
        if c[0] in('rain','whoosh','beep','riser') and len(c)>3:add(F[c[0]](c[2]),when(c[1]),c[3])
        else:add(F[c[0]](),when(c[1]),c[2] if len(c)>2 else 1)
    add(boom(),T['dur']-1.35,.7);tw=when('@'+J['twist'])-.05;mus=make(T['dur'],tw,T['dur']-1.3);mus=np.pad(mus[:n],(0,max(0,n-len(mus))));env=np.convolve(np.abs(v)[::480],np.ones(25)/25,'same');env=np.interp(np.arange(n),np.arange(len(env))*480,env)
    vr=np.sqrt((v[np.abs(v)>.01]**2).mean())*.85;k=int(tw*SR);mus*=vr*10**(-10.5/20)/np.sqrt((mus[k:k+8*SR]**2).mean());x=v*.85+mus*(1-.3*np.clip(env/.08,0,1))+np.tanh(fx[:n])*.3;m=SR//4;x[-m:]*=np.linspace(1,0,m);x=np.tanh(x*1.1)/1.05;sf.write(W+'/mix.wav',np.stack([x,x],1),SR)
def node(*a):sp.run(['node','run.mjs',ep,*map(str,a)],check=True)
T=lambda:json.load(open(E+'/timing.json'))
if cmd=='voice':voice()
elif cmd in('still','sheet'):
    ts=sys.argv[3:] or [round(s['a']+(s['b']-s['a'])*q,2) for s in T()['shots'] for q in(.3,.88)];node('still',*ts);sp.run(['montage',*[f'{W}/s_{t}.jpg' for t in ts],'-tile','9x','-geometry','210x+3+3',W+'/sheet.jpg'],check=True);print(W+'/sheet.jpg')
elif cmd=='render':
    n=round(T()['dur']*30);h=n//2;[os.path.exists(f'{W}/{x}.mp4') and os.remove(f'{W}/{x}.mp4') for x in'ab'];P=[sp.Popen(['node','run.mjs',ep,'video',str(a),str(b),f'{W}/{o}.mp4']) for a,b,o in((0,h,'a'),(h,n,'b'))];sys.exit(max(p.wait() for p in P))
elif cmd=='join':
    mix();open(W+'/l.txt','w').write('file a.mp4\nfile b.mp4\n');o=f'{W}/{ep}.mp4';sp.run(f'ffmpeg -y -loglevel error -f concat -safe 0 -i {W}/l.txt -i {W}/mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart {o} && ffprobe -v error -show_entries format=duration,size -of csv {o} && ffmpeg -y -loglevel error -i {o} -vn {W}/f.wav',shell=True,check=True)
    from asr import words;print('HEARD:',' '.join(w[0] for w in words(W+'/f.wav')))
