# Procedural, gentle SFX bed (no SFX library was supplied). Narration is mixed separately, unchanged.
import numpy as np, wave
SR=44100; DUR=122.279; N=int(SR*DUR)+1; out=np.zeros(N,np.float32); rng=np.random.default_rng(1)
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
hum(0.0,3.9,98,0.08); heart(0.4,0.4); heart(1.5,0.45); heart(2.5,0.5)
chime(3.9,[C5,E5,G5,C6],0.16,0.16)                 # the reveal
rustle(4.1,0.8,0.15)
hum(4.0,6.5,196,0.03)
chime(15.3,[E5,G5],0.25,0.08)                       # time passes
for k in range(6): tap(18.8+k*0.3,0.18)              # climbing claws
step(22.5,0.3); step(23.4,0.3); add(24.1, bell(900,0.3,0.05), 0.12)   # house placed
chime(30.2,[C5,E5,G5],0.15,0.12)
for k in [40.6,40.9,41.2,41.9,42.2]: knock(k)        # soft knocks
for k in range(4): step(51.3+k*0.4,0.35)
rustle(52.9,0.7,0.25); add(53.0, bell(220,0.6,0.25), 0.06)       # door opens
chime(53.6,[G5,C6],0.12,0.1)
for k in range(10): tap(56.0+k*0.27 + (0.4 if k>4 else 0),0.3)   # Mimo knocks
hum(59.8,10.5,110,0.05)
def wind(t,sec,g=0.18):
    n=noise(sec); x=lp(n,0.01); e=np.sin(np.linspace(0,np.pi,len(x))); add(t,x*e*(0.7+0.3*np.sin(np.linspace(0,9,len(x)))),g)
wind(70.4,22,0.22)
for k in range(7): step(96.6+k*0.45,0.3)
for k in range(6): rustle(108.0+k*0.22,0.2,0.2)      # chair dragged
step(109.7,0.5); step(110.4,0.5)                       # climbing onto the chair
hum(112.7,9.5,98,0.09)
for i,b in enumerate([112.8,113.8,114.7,115.6,116.4,117.2,118.0,118.8,119.6,120.4]): heart(b,0.4+0.02*i)
out[int(121.6*SR):]=0
out/=max(1e-6,np.abs(out).max()); out*=0.25    # SFX peak about -12 dBFS before the mix gain
w=wave.open("progress/sfx_ep2.wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
print("sfx ok", len(out)/SR)
