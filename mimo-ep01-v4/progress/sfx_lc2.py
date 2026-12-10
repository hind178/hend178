# Procedural, gentle SFX bed (no SFX library was supplied). Narration is mixed separately, unchanged.
import numpy as np, wave
SR=44100; DUR=97.4; N=int(SR*DUR)+1; out=np.zeros(N,np.float32); rng=np.random.default_rng(1)
def add(t, sig, g=1.0):
    t=t+2.4 if t>=20.88 else t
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
    t=t+2.4 if t>=20.88 else t
    i=int(t*SR); j=min(N,i+len(sig)); music[i:j]+=sig[:j-i]*g
# sad piano: Am – F – C – G (and Dm) arpeggios, ~68 bpm eighths
NOTE={'A2':110,'C3':130.8,'D3':146.8,'E3':164.8,'F3':174.6,'G3':196,'A3':220,'B3':246.9,'C4':261.6,'D4':293.7,'E4':329.6,'F4':349.2,'G4':392,'A4':440,'C5':523.3,'E5':659.3}
CH=[['A2','E3','A3','C4','E4','C4'],['F3','C4','F4','A4','F4','C4'],['C3','G3','C4','E4','G4','E4'],['G3','D4','G4','B3','D4','G3'],['D3','A3','D4','F4','A4','F4'],['A2','E3','A3','C4','E4','A3']]
def play(t0,t1,g=0.11,start=0):
    step=0.44; t=t0; i=start*6
    while t<t1-0.2:
        ch=CH[(i//6)%len(CH)]; f=NOTE[ch[i%6]]; padd(t,piano(f,2.6),g*(1.0 if i%6==0 else 0.7))
        if i%6==0: padd(t,piano(f/2,3.0),g*0.6)
        if i%12==3: padd(t,piano(NOTE['E5'] if (i//6)%2==0 else NOTE['C5'],2.0),g*0.35)
        t+=step; i+=1
play(0.3,5.6,0.10); play(9.0,20.9,0.10,1)
play(29.5,42.2,0.11,2); play(46.95,55.6,0.10,4); play(61.4,69.0,0.10,0); play(72.2,79.16,0.10,1)
music[int(81.56*SR):]=0          # the cup stops → music cuts dead
for a in [92.0]: [padd(a+j*0.6,piano(NOTE[n],3.0),0.10) for j,n in enumerate(['A3','C4','E4'])]
# heartbeats
for x in np.arange(5.7,9.0,0.85): heart(x,0.5)
for x in np.arange(21.0,23.8,1.0): heart(x,0.35)
for x in np.arange(50.9,53.0,0.75): heart(x,0.35)
for x in np.arange(83.2,90.2,0.62): heart(x,0.55)
# wall clock in the silences
for x in np.arange(20.9,29.5,1.0): tick(x,0.18)
for x in np.arange(79.2,80.85,1.0): tick(x,0.18)
# rain / room
rain(0,20.87,0.06); rain(20.87,2.4,0.06); rain(20.9,8.6,0.04); rain(29.5,12.7,0.05); rain(42.2,4.8,0.11); thunder(43.0,0.32)
tap(42.25,0.3)  # hang up
amb(46.95,8.6,0.04); ding(50.9,0.18)
# typing / deleting / send
for x in np.arange(55.8,57.1,0.09): tap(x+0.02*np.sin(x*37),0.05)
for x in np.arange(57.1,57.5,0.06): tap(x,0.04)
for x in np.arange(57.5,60.1,0.09): tap(x+0.02*np.sin(x*31),0.05)
whoosh(60.55,0.5,0.35); add(60.85,bell(1320,0.3,0.06),0.12)
hum(69.06,3.1,82,0.06)
# kitchen: kettle hiss, cup clink
amb(72.16,7.0,0.05); scratch(72.4,6.5,0.02); add(75.9,bell(2600,0.4,0.08),0.08)
# door
slam(83.0,0.7)
rustle(89.6,0.6,0.25); add(90.3,bell(55,2.5,1.2),0.25)
mix=out+music
mix/=max(1e-6,np.abs(mix).max()); mix*=0.32
mix[int(90.32*SR):int(90.32*SR)+int(0.02*SR)]*=np.linspace(1,1,int(0.02*SR))
with wave.open('progress/sfx_lc2.wav','wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes())
print('sfx ok')
