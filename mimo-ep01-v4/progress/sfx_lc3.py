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
def padd(t,sig,g):
    i=int(t*SR); j=min(N,i+len(sig)); music[i:j]+=sig[:j-i]*g
NOTE={'A2':110,'C3':130.8,'D3':146.8,'E3':164.8,'F3':174.6,'G2':98,'G3':196,'A3':220,'B3':246.9,'C4':261.6,'D4':293.7,'E4':329.6,'F4':349.2,'G4':392,'A4':440,'B4':493.9,'C5':523.3,'D5':587.3,'E5':659.3,'G5':784}
SAD=[['A2','E3','A3','C4','E4','C4'],['F3','C4','F4','A4','F4','C4'],['C3','G3','C4','E4','G4','E4'],['G3','D4','G4','B3','D4','G3']]
WARM=[['C3','G3','C4','E4','G4','E4'],['G2','D4','G4','B4','D5','B4'],['A2','E3','A3','C4','E4','C4'],['F3','C4','F4','A4','C5','A4']]
def play(t0,t1,CH,g=0.10,step=0.44,start=0,top=True):
    t=t0; i=start*6
    while t<t1-0.2:
        ch=CH[(i//6)%len(CH)]; f=NOTE[ch[i%6]]; padd(t,piano(f,2.6),g*(1.0 if i%6==0 else 0.7))
        if i%6==0: padd(t,piano(f/2,3.0),g*0.6)
        if top and i%12==3: padd(t,piano(NOTE['E5'] if (i//6)%2==0 else NOTE['C5'],2.0),g*0.35)
        t+=step; i+=1
# final timeline: A0 B5.74 D14.44 (clock 20.15) E22.65 F27.38 G33.35 H41.68 I47.86 J54.14 K59.52 L68.26 Mq71.36 N84.12 O92.34 Z99.7
play(0.2,14.3,SAD,0.10)                 # sad piano; stops at the father's silence
for x in np.arange(14.6,22.6,1.0): tick(x,0.2)   # silence + wall clock
for x in np.arange(14.6,20.0,0.95): heart(x,0.35)
for a,n in [(27.4,'A3'),(28.0,'C4'),(28.6,'E4'),(29.2,'A4')]: padd(a,piano(NOTE[n],3.5),0.10)  # the hug
play(30.2,47.7,SAD,0.09,start=1)
add(34.1,bell(1100,0.5,0.15),0.06)      # crack of the glass heart
for x in np.arange(36.2,38.6,0.18): buzz(x,0.09,0.05)  # phone ringing (mom eyes it)
for x in np.arange(41.8,47.6,0.8): heart(x,0.4)       # accused
whoosh(46.3,1.2,0.35); chime(46.6,[C5,E5,G5],0.1,0.12)  # 18 → 19
knock(48.0,0.5); knock(48.25,0.5); step(48.7,0.4); step(49.2,0.4)   # suitor at the door
amb(51.2,3.0,0.05)
play(48.0,58.5,SAD,0.08,start=2,top=False)
add(56.6,bell(330,0.6,0.2),0.15)        # diary closes
chime(58.8,[C5,E5,G5,C6],0.14,0.14)     # ووافقت
whoosh(59.4,1.2,0.3)
play(59.6,99.6,WARM,0.10,step=0.40)     # warm piano to the end
chime(60.8,[E5,G5,C6],0.1,0.12)          # flowers
chime(68.3,[G5,C6],0.12,0.1)             # laugh
add(72.6,bell(2400,0.3,0.06),0.08)       # lock click
chime(88.5,[C5,E5,G5],0.15,0.1)
whoosh(92.3,1.0,0.3); add(93.4,bell(1568,0.6,0.2),0.12)   # envelope
music[int(99.6*SR):]*=np.linspace(1,0,N-int(99.6*SR))
for a,n in [(99.8,'C4'),(100.3,'E4'),(100.8,'G4'),(101.3,'C5')]: padd(a,piano(NOTE[n],3.0),0.10)
mix=out+music
mix/=max(1e-6,np.abs(mix).max()); mix*=0.3
with wave.open('progress/sfx_lc3.wav','wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes())
print('sfx ok')
