# Procedural, gentle SFX bed (no SFX library was supplied). Narration is mixed separately, unchanged.
import numpy as np, wave
SR=44100; DUR=76.0; N=int(SR*DUR)+1; out=np.zeros(N,np.float32); rng=np.random.default_rng(1)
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
def ring(t,g=0.18):
    n=int(SR*0.75); tt=np.arange(n)/SR; s=(np.sin(2*np.pi*440*tt)+np.sin(2*np.pi*480*tt))*0.5; e=np.minimum(1,tt/0.02)*np.minimum(1,(0.75-tt)/0.05); add(t,(s*e).astype(np.float32),g)
def chirp(t,g=0.05):
    n=int(SR*0.12); tt=np.arange(n)/SR; f=2600+1400*np.sin(np.pi*tt/0.12); s=np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*tt/0.12); add(t,s.astype(np.float32),g)
def pad(t,sec,fs,g=0.025):
    tt=np.arange(int(SR*sec))/SR; s=sum(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*2*f*tt) for f in fs)
    e=np.minimum(1,np.minimum(tt/1.5,(sec-tt)/1.5)); add(t,(s*e).astype(np.float32),g)
A2,C3,E3,G3,A3,F3,D3=110.0,130.8,164.8,196.0,220.0,174.6,146.8
# music bed
pad(0,18.9,[A2,E3,C3*2],0.02); pad(20.9,12.0,[C3,G3,E3*2],0.018); pad(32.8,15.0,[F3,C3*2,A3],0.018); pad(47.6,11.5,[D3,A3,F3*2],0.018); pad(58.9,13.7,[A2,E3,C3*2],0.022)
for i,tn in enumerate([0.4,2.4,4.4,6.4,8.4,10.4,12.4,14.4,16.4]): add(tn, bell([E5,C5,A3*2,C5,E5,G5,E5,C5,A3*2][i]*0.5,2.5,1.2), 0.05)
# night + rain
rain(0,18.9,0.09); thunder(3.1,0.3)
heart(11.6,0.4); heart(12.6,0.45); heart(13.6,0.5)
# rewind
whoosh(18.75,2.2,0.55); scratch(18.9,1.9,0.06)
# courtyard
chime(20.96,[C5,E5,G5],0.12,0.07); amb(20.96,11.9,0.05)
for k in range(9): chirp(21.4+k*1.27+0.3*np.sin(k),0.035)
knock(24.05,0.6); add(24.1,bell(1800,0.5,0.15),0.12); knock(24.3,0.4)
for k in range(10): tap(26.9+k*0.25,0.08)
chime(29.3,[G5,C6],0.1,0.08)
step(30.0,0.3); step(30.45,0.3); step(30.9,0.3)
# storybook
chime(32.9,[C5,E5,G5,C6,E5*2],0.14,0.07); chime(36.9,[G5,E5],0.2,0.06)
hum(39.2,3.6,196,0.03); knock(41.35,0.35); tap(41.4,0.2)
scratch(42.9,2.4,0.05); rustle(45.0,0.7,0.2); chime(45.6,[C5,G5,C6],0.1,0.07)
amb(47.68,11.3,0.04); add(57.7,bell(880,0.25,0.06),0.08)
# fear: clock
for k in range(10): tap(59.2+k*0.5,0.12 if k%2==0 else 0.08)
add(64.12,bell(220,3.0,1.6),0.12)
# call
rain(66.48,6.1,0.08); tap(67.85,0.3); tap(68.05,0.15)
ring(69.2,0.14); ring(70.05,0.14)
add(71.3,bell(1200,0.1,0.02),0.06)
out[int(72.6*SR):int(73.3*SR)]=0
chime(73.4,[A3*2,C5,E5],0.2,0.05)
out/=max(1e-6,np.abs(out).max()); out*=0.3
with wave.open('progress/sfx_lc1.wav','wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes())
print('sfx ok', out.max())
