# Gentle procedural SFX + very quiet piano bed for «حنين ودعاء». Narration is mixed in unchanged by ffmpeg.
import numpy as np, wave, sys
from scipy.signal import lfilter
SR=44100; rng=np.random.default_rng(7)
def mk(dur):
    global out,N; N=int(SR*dur)+1; out=np.zeros(N,np.float32)
def add(t,sig,g=1.0):
    i=int(t*SR); j=min(N,i+len(sig)); 
    if j>i: out[i:j]+=sig[:j-i]*g
def env(n,a=0.01,r=0.3):
    t=np.arange(n)/SR; return (np.minimum(1,t/max(a,1e-4))*np.exp(-t/max(r,1e-4))).astype(np.float32)
def lp(x,k): return lfilter([k],[1,-(1-k)],x).astype(np.float32)
def noise(s): return rng.standard_normal(int(SR*s)).astype(np.float32)
def fade(x,a=1.0):
    n=len(x); e=np.minimum(1,np.minimum(np.arange(n)/(SR*a),np.arange(n)[::-1]/(SR*a))); return x*e
def step(t,g=0.22): n=noise(0.12); add(t,lp(n,0.03)*env(len(n),0.003,0.04)*3,g)
def steps(a,b,rate=2.1,g=0.22):
    t=a
    while t<b: step(t+rng.uniform(-0.02,0.02),g*rng.uniform(0.8,1.1)); t+=1/rate
def knock(t,g=0.5):
    n=int(SR*0.09); tt=np.arange(n)/SR; add(t,((np.sin(2*np.pi*180*tt)+0.6*np.sin(2*np.pi*420*tt))*np.exp(-tt/0.018)).astype(np.float32),g)
def creak(t,g=0.08):
    n=int(SR*0.8); tt=np.arange(n)/SR; f=320+60*np.sin(tt*9); s=np.sin(2*np.pi*np.cumsum(f)/SR)*(0.5+0.5*np.sin(2*np.pi*31*tt)); add(t,(s*np.sin(np.linspace(0,np.pi,n))).astype(np.float32),g)
def amb(a,b,g=0.05,k=0.004): x=lp(noise(b-a),k)*8; add(a,fade(x,0.8),g)
def kids(a,b,g=0.035):  # distant schoolyard murmur
    n=noise(b-a); x=lp(n,0.06)-lp(n,0.01); m=0.6+0.4*lp(np.abs(noise(b-a)),0.0005)*3; add(a,fade(x*m,0.6),g)
def tick(t,g=0.1):
    n=int(SR*0.03); tt=np.arange(n)/SR; add(t,(np.sin(2*np.pi*2400*tt)*np.exp(-tt/0.004)+0.5*np.sin(2*np.pi*900*tt)*np.exp(-tt/0.008)).astype(np.float32),g)
def bell(f,sec=2.0,r=0.8):
    t=np.arange(int(SR*sec))/SR; return ((np.sin(2*np.pi*f*t)+0.35*np.sin(2*np.pi*f*2.01*t))*env(len(t),0.005,r)).astype(np.float32)
def schoolbell(t,g=0.06):
    for i in range(6): add(t+i*0.16,bell(880,0.4,0.15),g)
def rustle(t,sec=0.6,g=0.12):
    n=noise(sec); x=lp(n,0.25)-lp(n,0.03); e=np.sin(np.linspace(0,np.pi,len(n))); add(t,x*e,g)
def pen(a,b,g=0.025):
    n=noise(b-a); x=n-lp(n,0.3); m=(0.5+0.5*np.sin(np.linspace(0,(b-a)*2*np.pi*4.5,len(x))))**2; add(a,fade(x*m,0.15),g)
def zip_(t,g=0.05):
    n=noise(0.7); x=n-lp(n,0.4); m=(np.sin(np.linspace(0,0.7*2*np.pi*40,len(x)))>0)*1.0; add(t,fade(x*m,0.05),g)
def piano(f,sec=4.0):
    tt=np.arange(int(SR*sec))/SR
    s=sum((0.55**h)*np.sin(2*np.pi*f*(h+1)*tt)*np.exp(-tt*(0.9+h*0.8)) for h in range(4)); return (s*np.minimum(1,tt/0.006)).astype(np.float32)
def bed(a,b,notes,g=0.022,every=2.6):
    t=a; i=0
    while t<b-1.5: add(t,piano(notes[i%len(notes)]),g); add(t+every/2,piano(notes[(i+2)%len(notes)]*0.5),g*0.6); t+=every; i+=1
Am=[440,523.25,659.25,587.33,523.25,493.88]; Fm=[349.23,440,523.25,493.88,440,392]
def save(p):
    pk=np.max(np.abs(out)); x=out/(pk if pk>0.98 else 1)
    with wave.open(p,'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype(np.int16).tobytes())

# ---------------- EP1 (102.61 s) ----------------
mk(103.2)
amb(0,31.4,0.05); steps(0.2,5.1,2.1)              # morning street, Haneen walking
steps(14.6,16.5,2.1); [knock(14.52+d) for d in (2.6,3.0,3.4)]
creak(19.2); steps(20.5,22.2,2.2,0.16); steps(22.4,26.1,2.1,0.18)
kids(31.4,38.8); steps(38.9,41.8,1.5,0.15)
[tick(41.88+i*0.25) for i in range(5)]; rustle(43.2,0.4,0.07); rustle(43.9,0.5,0.12); schoolbell(44.5)
kids(44.45,45.84,0.03); amb(45.8,49.7,0.05); steps(45.9,49.6,2.2,0.2)
# 49.7 — no impact sound: the ambience simply stops; a single soft low tone under the teacher's turn
amb(54.96,61.8,0.03,0.002); creak(57.1,0.04)
amb(61.8,65.8,0.03); steps(61.9,65.7,1.4,0.14)
[knock(65.76+d,0.32) for d in (0.8,1.2,1.6)]; creak(68.2,0.05)
bed(62.2,102.4,Am,0.02,2.8)
amb(88.7,102.6,0.02,0.002)
save('progress/hd/sfx1.wav')

# ---------------- EP2 (84.27 s) ----------------
mk(84.9)
amb(0,6.2,0.02,0.002)
bed(0.4,77.0,Fm,0.02,2.8)                          # quiet bed, gone before the prayer
rustle(26.0,0.4,0.05)
zip_(28.9); rustle(29.4,0.6,0.08); knock(30.4,0.15); zip_(30.6,0.04)
amb(30.98,40.2,0.03); steps(31.0,33.7,1.9,0.18); steps(33.8,35.2,1.8,0.15)
pen(36.12,37.7); steps(40.2,41.4,1.9,0.16)
pen(50.4,52.0); amb(52.0,59.5,0.03); [knock(53.94+d,0.32) for d in (0.5,0.9,1.3)]; creak(57.0,0.05)
pen(59.5,63.5); kids(66.7,69.8,0.025)
rustle(76.0,0.7,0.1)
amb(77.8,84.2,0.012,0.002)                          # prayer: almost silence
save('progress/hd/sfx2.wav')
print('ok')
