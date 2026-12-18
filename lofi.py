import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
def make(dur,turn,end,SR=48000,mood='lofi',seed=0):
    if mood!='lofi':
        import moods;return moods.make(dur,turn,end,SR,mood,seed)
    """original lo-fi bedroom-pop cue, E major, 96 bpm: wobbly keys, round bass, soft drum machine; drums drop out at `turn`, then return fuller"""
    rng=np.random.default_rng(29);n=int((dur+3)*SR);b=60/96;hz=lambda m:440*2**((m-69)/12)
    F=lambda x,c,k='low':sosfilt(butter(2,c,k,fs=SR,output='sos'),x);keys=np.zeros(n);rest=np.zeros(n)
    def add(B,x,t):
        i=int(t*SR)
        if 0<=i<n:x=x[:n-i];B[i:i+len(x)]+=x
    def ep(m,d,a=1):
        t=np.arange(int(d*SR))/SR;f=hz(m);x=np.sin(2*np.pi*f*t+1.3*np.exp(-t*3.5)*np.sin(2*np.pi*f*t))+.12*np.sin(2*np.pi*f*7*t)*np.exp(-t*22)
        return a*x*np.exp(-t*1.1)*np.minimum(1,t*180)*np.clip((d-t)*9,0,1)
    def lead(m,d,a=1):
        t=np.arange(int(d*SR))/SR;f=hz(m);ph=2*np.pi*f*t+.22*np.sin(2*np.pi*5.1*t)*np.minimum(1,t*3);return a*F(np.sin(ph)+.3*np.sin(3*ph)/3+.2*np.sin(2*ph),1900)*np.minimum(1,t*30)*np.clip((d-t)*8,0,1)
    def bass(m,d,a=1):
        t=np.arange(int(d*SR))/SR;f=hz(m);return a*(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*4))*np.minimum(1,t*90)*np.clip((d-t)*16,0,1)
    def kick(a=1):
        t=np.arange(int(.3*SR))/SR;return a*np.sin(2*np.pi*(50*t+4*(1-np.exp(-t*35))))*np.exp(-t*12)
    def snr(a=1):
        t=np.arange(int(.2*SR))/SR;return a*(.7*F(F(rng.normal(size=len(t)),4200),700,'high')*np.exp(-t*22)+.5*np.sin(2*np.pi*185*t)*np.exp(-t*30))
    def hat(a=1):
        t=np.arange(int(.05*SR))/SR;return a*F(rng.normal(size=len(t)),6000,'high')*np.exp(-t*90)
    C=[(40,[59,63,68,71]),(45,[61,64,68,73]),(42,[61,64,69,76]),(47,[57,63,66,73])]   # Emaj7 Amaj7 F#m7 B7sus-ish
    tune={2:(80,.7),5:(78,.5),7:(76,.9),18:(75,.6),21:(73,.5),22:(76,1.1),34:(76,.5),36:(78,.5),38:(83,1.2),50:(81,.6),53:(80,.5),55:(78,1.0)}
    t=0.;k=0
    while t<end:
        r,c=C[(k//8)%4];bar=k%8;hold=turn<=t<turn+4*b;late=t>=turn+4*b;sw=(.035 if k%2 else 0)
        if bar in(0,3,6):
            for j,m in enumerate(c):add(keys,ep(m,(2.6 if bar==0 else 1.3)*b,.5 if bar==0 else .3),t+sw+j*.012)
        if not hold and bar in(0,3,5):add(rest,bass(r if bar!=5 else r+7,1.1*b,.85),t+sw)
        if not hold and k>=8:
            if bar in(0,5):add(rest,kick(.9),t+sw)
            if bar in(2,6):add(rest,snr(.42 if not late else .55),t)
            add(rest,hat(.11 if bar%2 else .17),t+sw)
        if (k%64) in tune and not hold:
            m,d=tune[k%64];add(keys,lead(m,d*2*b,.26 if not late else .36),t+sw)
            if late:add(keys,lead(m-12,d*2*b,.14),t+sw)
        t+=b/2;k+=1
    for j,m in enumerate(C[0][1]):add(keys,ep(m,2.4,.6),end+j*.03)
    add(rest,bass(40,1.6,.8),end)
    ti=np.arange(n)/SR;wob=ti+.0011*np.sin(2*np.pi*.7*ti)+.0005*np.sin(2*np.pi*3.3*ti);keys=.7*np.interp(wob,ti,keys)+.45*np.interp(ti-.013-.003*np.sin(2*np.pi*.5*ti),ti,keys)
    d=int(1.0*SR);ir=F(rng.normal(size=d),3000)*np.exp(-np.arange(d)/SR*6);ir/=np.sqrt((ir**2).sum());keys=keys+.28*fftconvolve(keys,ir)[:n]
    x=F(np.tanh(.8*(keys*.5+rest*.75)),6500);return x[:int(dur*SR)]
