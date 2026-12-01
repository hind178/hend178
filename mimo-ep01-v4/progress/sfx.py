# Procedural, gentle SFX bed (no SFX library was supplied). Narration is mixed separately, unchanged.
import numpy as np, wave
SR=44100; DUR=97.567; N=int(SR*DUR)+1; out=np.zeros(N,np.float32); rng=np.random.default_rng(1)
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
C5,D5,E5,G5,A5,C6=523.3,587.3,659.3,784.0,880.0,1046.5
chime(0.3,[C5,E5,G5,C6],0.18,0.18)            # opening
hum(5.4,4.8,220,0.04)                          # TV ambience
chime(10.35,[G5,A5,C6],0.1,0.12)               # blue sky
chime(15.1,[E5,G5],0.1,0.15)                   # thought bubble
whoosh(20.7,1.6,0.35); 
for k in range(12): rustle(21.2+k*0.42,0.35,0.12)   # leaves / years pass
for k in range(4): step(28.6+k*0.45,0.45)      # mother walks in
chime(35.1,[C5,E5,G5,C6,E5*2],0.09,0.16)       # wish came true
chime(40.1,[G5,C6,E5*2],0.08,0.14)
chime(48.4,[C5,G5,C6],0.15,0.2)                # name: Mimo
for k in range(14): nibble(50.0+k*0.36+0.05*rng.random(),0.12)   # sipping
chime(55.3,[E5,G5,A5],0.12,0.12)
for k,tt in enumerate([58.9,59.8,60.6,61.5]): add(tt, bell(2400+300*k,0.4,0.08), 0.1)  # dishes
for k in range(7): step(63.2+k*0.52,0.35)      # Hind comes home
for k in range(40): nibble(67.8+k*0.15+0.04*rng.random(),0.22)   # macro nibbling
hum(73.8,3.3,98,0.10)                          # absence
for k in range(9): step(77.2+k*0.38,0.35)      # searching
rustle(77.5,0.7,0.15); rustle(79.6,0.7,0.15)
rustle(83.2,1.1,0.35)                          # jacket off the hook
step(85.6,0.6)                                 # heavy pocket
hum(86.0,2.4,130,0.06)                         # something warm
add(88.35, bell(440,1.2,0.5), 0.12)            # puzzled
rustle(90.1,1.4,0.3)                           # hand into pocket
hum(91.8,4.9,98,0.09)
def heart(t, g=0.6):
    for dt, a in ((0, 1.0), (0.22, 0.7)):
        n=int(SR*0.18); tt=np.arange(n)/SR; s=np.sin(2*np.pi*52*tt)*np.exp(-tt/0.05); add(t+dt, s.astype(np.float32), g*a)
bt=85.4
while bt < 96.5:
    heart(bt, 0.55); bt += max(0.55, 1.05 - (bt-85.4)*0.045)
rustle(90.15,0.45,0.4)
out/=max(1e-6,np.abs(out).max()); out*=0.25    # SFX peak about -12 dBFS before the mix gain
out[int(96.75*SR):]=0
w=wave.open("progress/sfx.wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
print("sfx ok", len(out)/SR)
