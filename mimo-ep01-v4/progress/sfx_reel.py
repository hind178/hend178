# Procedural, gentle SFX bed (no SFX library was supplied). Narration is mixed separately, unchanged.
import numpy as np, wave
SR=44100; DUR=57.0; N=int(SR*DUR)+1; out=np.zeros(N,np.float32); rng=np.random.default_rng(1)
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
amb(0,4.8,0.06)
chime(3.4,[C5,E5,G5],0.18,0.08)
for k in [4.76,6.30,7.80,9.40,10.90]: rustle(k-0.05,0.35,0.12); add(k, bell(880,0.8,0.04), 0.05)
rain(10.9,1.6,0.10)
rustle(12.36,0.9,0.22)
scratch(13.2,2.6,0.05); scratch(16.0,1.2,0.05)
chime(17.2,[E5,G5,C6],0.15,0.08)
chime(20.0,[C5,E5,G5,C6],0.2,0.07); chime(22.9,[G5,C6],0.25,0.08)
for k in range(10): tap(25.2+k*0.37,0.05)
buzz(29.45,0.3,0.12); buzz(29.95,0.3,0.12)
for k in [32.45,33.25,34.05]: add(k, bell(1320,0.25,0.06), 0.10)
chime(35.4,[C5,E5,G5,C6,E5*2],0.12,0.08)
hum(39.3,12,196,0.03)
scratch(39.7,3.8,0.045)
chime(44.0,[C5,E5,G5],0.25,0.07)
chime(51.3,[C5,E5,G5,C6],0.22,0.12)
hum(51.3,5.6,130.8,0.04)
out/=max(1e-6,np.abs(out).max()); out*=0.25    # SFX peak about -12 dBFS before the mix gain
w=wave.open("progress/sfx_reel.wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
print("sfx ok", len(out)/SR)
