"""original music beds besides the lo-fi one: spooky, bouncy, epic, sneaky, space, desert. Same shape: full at first, breaks at `turn`, comes back bigger."""
import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
# bpm, chords (bass, notes), melody scale, style switches
MOODS={
'spooky':dict(bpm=84,ch=[(38,[62,65,69]),(34,[58,62,65]),(41,[60,65,68]),(33,[57,61,64])],sc=[74,76,77,81,80,73],key='bell',drum='sparse',bass='long'),
'bouncy':dict(bpm=122,ch=[(36,[60,64,67]),(45,[60,64,69]),(41,[60,65,69]),(43,[59,62,67])],sc=[72,74,76,79,81,84],key='pluck',drum='four',bass='bounce'),
'epic':dict(bpm=100,ch=[(38,[57,62,65]),(34,[58,62,65]),(41,[57,60,65]),(36,[55,60,64])],sc=[74,77,76,72,69,81],key='string',drum='taiko',bass='long'),
'sneaky':dict(bpm=104,ch=[(40,[59,64,67]),(40,[60,64,69]),(45,[60,64,69]),(47,[59,63,66])],sc=[76,79,78,74,71,83],key='pluck',drum='snap',bass='walk'),
'space':dict(bpm=90,ch=[(36,[55,59,64,67]),(33,[55,60,64,67]),(41,[57,60,64,69]),(43,[57,62,67,71])],sc=[79,83,86,88,91,84],key='arp',drum='soft',bass='long'),
'desert':dict(bpm=110,ch=[(40,[59,64,68]),(41,[60,65,69]),(40,[59,64,68]),(38,[57,62,65])],sc=[76,77,80,81,83,71],key='pluck',drum='hand',bass='bounce')}
def make(dur,turn,end,SR,mood,seed=0):
    o=MOODS[mood];rng=np.random.default_rng(seed*7+3);n=int((dur+3)*SR);b=60/(o['bpm']*(1+.04*((seed*5)%3-1)));tr=[0,2,-2,3,-3][seed%5];hz=lambda m:440*2**((m+tr-69)/12);K=np.zeros(n);B=np.zeros(n)
    F=lambda x,c,k='low':sosfilt(butter(2,c,k,fs=SR,output='sos'),x);T=lambda d:np.arange(int(d*SR))/SR;N=lambda t:rng.normal(size=len(t))
    def add(D,x,t):
        i=int(t*SR)
        if 0<=i<n:x=x[:n-i];D[i:i+len(x)]+=x
    def note(k,m,d,a):
        f=hz(m);t=T(max(d,.5) if k!='string' else d);p=2*np.pi*f*t
        if k=='pluck':return a*(np.sin(p)+.5*np.sin(2*p)*np.exp(-t*9)+.25*np.sin(3*p)*np.exp(-t*16))*np.exp(-t*7)*np.minimum(1,t*400)
        if k=='bell':t=T(2.4);p=2*np.pi*f*t;return .8*a*(np.sin(p)+.45*np.sin(2.76*p)*np.exp(-t*4)+.2*np.sin(5.4*p)*np.exp(-t*9))*np.exp(-t*2)*np.minimum(1,t*500)
        if k=='string':v=.004*np.sin(2*np.pi*5.2*t)*f/5;return .5*a*F(sum(np.sin(h*(p*(1+c)+v))/h for h in range(1,6) for c in(-.0022,.0025)),2600)*np.minimum(1,t*5)*np.clip((d-t)*4,0,1)
        return .7*a*(np.sin(p)+.3*np.sin(2*p))*np.exp(-t*4)*np.minimum(1,t*120)
    def bass(m,d,a=1):t=T(d);p=2*np.pi*hz(m)*t;return a*(np.sin(p)+.35*np.sin(2*p)*np.exp(-t*4))*np.minimum(1,t*90)*np.clip((d-t)*12,0,1)
    def kick(a,deep=0):t=T(.5 if deep else .3);return a*np.sin(2*np.pi*((62 if deep else 50)*t+4*(1-np.exp(-t*(20 if deep else 35)))))*np.exp(-t*(6 if deep else 12))
    def hat(a,d=90):t=T(.07);return a*F(N(t),6500,'high')*np.exp(-t*d)
    def snap(a):t=T(.12);return a*F(F(N(t),1300,'high'),5200)*np.exp(-t*45)
    def hand(a,f):t=T(.22);return a*np.sin(2*np.pi*(f*t+2*(1-np.exp(-t*40))))*np.exp(-t*18)
    # one melody per episode, made from the mood's scale so no two videos share a tune
    mel=[(int(p),o['sc'][int(rng.integers(len(o['sc'])))],float(rng.choice([.5,1,1.5]))) for p in sorted(rng.choice(np.arange(0,32),9,replace=False))]
    t=0.;k=0
    while t<end:
        r,c=o['ch'][(k//8)%4];bar=k%8;hold=turn<=t<turn+4*b;late=t>=turn+4*b;g=1.2 if late else 1;s=o['key'];d=o['drum']
        if s=='string':
            if bar==0:[add(K,note(s,m,4.1*b,.4*g),t) for m in c]
            if not hold:add(K,note('pluck',c[[0,2,1,2][bar%4]]-12,.4,.35),t)
        elif s=='arp':
            add(K,note(s,c[[0,2,1,3,2,1,3,2][bar]]+12,.5,.42*g),t)
            if bar==0:[add(K,note('string',m,4.1*b,.16),t) for m in c]
        elif s=='bell':
            if bar in(0,3):[add(K,note(s,m,2,.28),t+j*.03) for j,m in enumerate(c)]
            if bar==0:[add(K,note('string',m-12,4.1*b,.18),t) for m in c]
        elif bar%2==1 or bar==0:[add(K,note(s,m,.4,.36 if bar%2 else .25),t) for m in c]
        if not hold:
            q=o['bass']
            if q=='long' and bar==0:add(B,bass(r,3.8*b,.7),t)
            if q=='bounce' and bar%2==0:add(B,bass(r+(7 if bar%4 else 0),.8*b,.75),t)
            if q=='walk' and bar%2==0:add(B,bass(r+[0,3,5,7][bar//2],.85*b,.75),t)
            if k>=8 or d in('sparse','soft'):
                if d=='four':
                    if bar%2==0:add(B,kick(.8),t)
                    else:add(B,hat(.2,60),t)
                    if bar in(2,6):add(B,snap(.5*g),t)
                if d=='taiko' and bar in((0,3,4,6) if late else(0,3,6)):add(B,kick(.95 if bar==0 else .6,1),t)
                if d=='snap':
                    if bar in(2,6):add(B,snap(.6*g),t)
                    if bar==0 or late and bar==5:add(B,kick(.6),t)
                if d=='hand':
                    if bar in(0,3,6):add(B,hand(.7,85),t)
                    if bar in(2,5,7):add(B,hand(.45,190),t)
                    add(B,hat(.08),t)
                if d=='sparse' and bar==0:add(B,kick(.5,1),t)
                if d=='soft' and k>=8:
                    if bar in(0,5):add(B,kick(.6),t)
                    add(B,hat(.1),t+b/4)
            for p,m,l in mel:
                if p==k%32:add(K,note('pluck' if s in('pluck','string') else 'bell',m,l*b,.45*g),t);late and add(K,note('pluck',m+12,l*b,.16),t)
        t+=b/2;k+=1
    for j,m in enumerate(o['ch'][0][1]):add(K,note('bell',m+12,2,.35),end+j*.05)
    add(B,bass(o['ch'][0][0],1.6,.8),end);d=int(1.3*SR);ir=F(rng.normal(size=d),3400)*np.exp(-np.arange(d)/SR*4.5);ir/=np.sqrt((ir**2).sum());K=K+(.45 if mood in('spooky','space','epic') else .2)*fftconvolve(K,ir)[:n]
    return F(np.tanh(.8*(K*.5+B*.75)),8500)[:int(dur*SR)]
