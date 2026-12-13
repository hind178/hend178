# Procedural, gentle SFX bed (no SFX library was supplied). Narration is mixed separately, unchanged.
import numpy as np, wave
SR=44100; DUR=104.4; N=int(SR*DUR)+1; out=np.zeros(N,np.float32); rng=np.random.default_rng(1)
def add(t, sig, g=1.0):
    i=int(t*SR); j=min(N,i+len(sig)); out[i:j]+=sig[:j-i]*g
def env(n, a=0.01, r=0.3):
    t=np.arange(n)/SR; e=np.minimum(1,t/max(a,1e-4))*np.exp(-t/max(r,1e-4)); return e.astype(np.float32)
def lp(x, k):  # one-pole low-pass
    y=np.empty_like(x); acc=0.0; a=k
    for i in range(len(x)): acc+=a*(x[i]-acc); y[i]=acc
    return y
def noise(sec): return rng.standard_normal(int(SR*sec)).astype(np.float32)
def bell(f, sec=2.0, r=0.8):
    t=np.arange(int(SR*sec))/SR
    s=(np.sin(2*np.pi*f*t)+0.35*np.sin(2*np.pi*f*2.01*t)+0.15*np.sin(2*np.pi*f*3.02*t))
    return (s*env(len(t),0.005,r)).astype(np.float32)
def chime(t, notes, step=0.12, g=0.25):
    for k,f in enumerate(notes): add(t+k*step, bell(f), g)
def whoosh(t, sec=1.4, g=0.5):
    n=noise(sec); x=lp(n,0.04); e=np.sin(np.linspace(0,np.pi,len(x)))**2; add(t, x*e, g)
def step(t, g=0.5):
    n=noise(0.12); x=lp(n,0.03)*env(len(n),0.003,0.04); add(t, x, g)
def rustle(t, sec=0.8, g=0.35):
    n=noise(sec); x=lp(n,0.25)-lp(n,0.03); e=np.abs(np.sin(np.linspace(0,np.pi*6,len(n))))*np.sin(np.linspace(0,np.pi,len(n))); add(t, x*e, g)
def nibble(t, g=0.25):
    n=noise(0.03); x=(n-lp(n,0.2))*env(len(n),0.001,0.008); add(t, x, g)
def hum(t, sec, f=110, g=0.12):
    tt=np.arange(int(SR*sec))/SR; s=np.sin(2*np.pi*f*tt)+0.5*np.sin(2*np.pi*f*1.5*tt); e=np.sin(np.linspace(0,np.pi,len(tt)))
    add(t, (s*e).astype(np.float32), g)
C5,E5,G5,C6=523.3,659.3,784.0,1046.5
def knock(t,g=0.55):
    n=int(SR*0.09); tt=np.arange(n)/SR; s=(np.sin(2*np.pi*180*tt)+0.6*np.sin(2*np.pi*420*tt))*np.exp(-tt/0.018); add(t,s.astype(np.float32),g)
def tap(t,g=0.35):
    n=int(SR*0.05); tt=np.arange(n)/SR; s=np.sin(2*np.pi*620*tt)*np.exp(-tt/0.01); add(t,s.astype(np.float32),g)
def heart(t, g=0.5):
    for dt, a in ((0, 1.0), (0.22, 0.7)):
        n=int(SR*0.18); tt=np.arange(n)/SR; s=np.sin(2*np.pi*52*tt)*np.exp(-tt/0.05); add(t+dt, s.astype(np.float32), g*a)
def amb(t,sec,g=0.08):
    n=noise(sec); x=lp(n,0.004); e=np.minimum(1,np.minimum(np.linspace(0,sec,len(x))/1.0,np.linspace(sec,0,len(x))/1.0)); add(t,x*e,g)
def rain(t,sec,g=0.12):
    n=noise(sec); x=n-lp(n,0.2); e=np.minimum(1,np.minimum(np.linspace(0,sec,len(x))/0.4,np.linspace(sec,0,len(x))/0.4)); add(t,x*e,g)
def scratch(t,sec,g=0.05):
    n=noise(sec); x=n-lp(n,0.3); m=(0.5+0.5*np.sin(np.linspace(0,sec*2*np.pi*5,len(x))))**2; add(t,x*m,g)
def buzz(t,sec,g=0.25):
    n=int(SR*sec); tt=np.arange(n)/SR; s=np.sin(2*np.pi*150*tt)*(np.sin(2*np.pi*8*tt)>0); add(t,s.astype(np.float32),g)
def thunder(t,g=0.35):
    n=noise(2.2); x=lp(lp(n,0.01),0.02); e=env(len(x),0.05,0.7); add(t,x*e*6,g)
def piano(f,sec=3.0):
    tt=np.arange(int(SR*sec))/SR
    s=sum((0.6**h)*np.sin(2*np.pi*f*(h+1)*tt*(1+0.0004*h))*np.exp(-tt*(1.2+h*0.9)) for h in range(5))
    a=np.minimum(1,tt/0.004); return (s*a).astype(np.float32)
def tick(t,g=0.16):
    n=int(SR*0.03); tt=np.arange(n)/SR; s=np.sin(2*np.pi*2400*tt)*np.exp(-tt/0.004)+0.5*np.sin(2*np.pi*900*tt)*np.exp(-tt/0.008); add(t,s.astype(np.float32),g)
def ding(t,g=0.2):
    add(t,bell(1568,0.8,0.25),g); add(t+0.12,bell(2093,0.8,0.25),g*0.8)
def slam(t,g=0.8):
    n=noise(0.5); x=lp(n,0.05)*env(len(n),0.002,0.12); add(t,x*4,g)
    nn=int(SR*0.4); tt=np.arange(nn)/SR; add(t,(np.sin(2*np.pi*70*tt)*np.exp(-tt/0.12)).astype(np.float32),g)
music=np.zeros(N,np.float32)
