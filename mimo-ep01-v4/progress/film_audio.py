# Procedural, gentle SFX bed (no SFX library was supplied). Narration is mixed separately, unchanged.
import numpy as np, wave
SR=44100; DUR=430.0; N=int(SR*DUR)+1; out=np.zeros(N,np.float32); rng=np.random.default_rng(1)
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
def loadw(p):
    with wave.open(p) as w: return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32767
EPA={i:loadw(f'progress/ep{i}_mix.wav') for i in (1,2,3)}
import json
FILM=[(x['kind'],x.get('ep',x.get('id',0)),x.get('from',0),x['len']) for x in json.load(open('src/lastcall/film.json'))]
NOTE={'A2':110,'C3':130.8,'E3':164.8,'G3':196,'A3':220,'C4':261.6,'E4':329.6,'G4':392,'A4':440,'C5':523.3,'D4':293.7,'F3':174.6,'B3':246.9,'D5':587.3,'E5':659.3}
def arp(a,ln,notes,g=0.12,step=0.5):
    tt=0.2
    while tt<ln-0.5:
        for n in notes:
            if tt>=ln-0.5: break
            add(a+tt,piano(NOTE[n],2.8),g); tt+=step
SAD=['A3','C4','E4','C4']; WARM=['C4','E4','G4','E4']
def xcue(id,a,ln):
    if id=='E1': rain(a,ln,0.07); arp(a,ln,['A2','E3','A3','C4'],0.10,0.7); thunder(a+5.5,0.25)
    if id=='X1': rain(a,ln,0.05); [heart(a+d,0.45) for d in np.arange(0.4,ln,0.9)]
    if id=='E2': amb(a,ln,0.06); [knock(a+d,0.05) for d in (1.1,2.7,4.2)]; arp(a,ln,['C4','E4','G4','C5'],0.08,0.45)
    if id=='X2': amb(a,ln,0.05); chime(a+5.0,[C5,E5,G5],0.1,0.12); arp(a,ln,WARM,0.08,0.45)
    if id=='X3': arp(a,ln,['F3','A3','C4','E4'],0.10,0.55); [chime(a+d,[G5],0.1,0.06) for d in np.arange(1.6,8.1,1.6)]
    if id=='X4': amb(a,ln,0.05); arp(a,ln,SAD,0.08,0.55)
    if id=='E4': amb(a,ln,0.05); [add(a+d,bell(2600,0.2,0.05),0.05) for d in (1.0,1.3,3.2)]
    if id=='X6': [heart(a+d,0.55) for d in np.arange(0.3,ln,0.8)]; add(a+5.0,bell(1800,0.6,0.15),0.12); add(a+6.2,bell(1500,0.6,0.15),0.1)
    if id=='X7': amb(a,ln,0.04); knock(a+5.6,0.5); knock(a+5.85,0.5); arp(a,ln,SAD,0.07,0.6)
    if id=='X8': rustle(a+4.2,1.8,0.3); add(a+8.2,bell(160,0.5,0.12),0.3); arp(a,ln,['A2','C4','E4','A3'],0.08,0.6)
    if id=='X9': amb(a,ln,0.04); arp(a,ln,WARM,0.10,0.4); chime(a+5.6,[E5,G5,C6],0.1,0.1); chime(a+9.0,[C5,E5,G5,C6],0.14,0.1)
    if id=='X10': arp(a,ln,['C4','G4','E4','G4','A3','E4','C4','E4','F3','C4','A3','C4'],0.09,0.6)
    if id=='X11': arp(a,ln,WARM,0.09,0.5)
seg=np.zeros(N,np.float32)
at=0.0
for kind,ep,frm,ln in FILM:
    a=round(at*30)/30
    if kind=='ep':
        x=EPA[ep][int(frm*SR):int((frm+ln)*SR)].copy()
        fi=int(0.15*SR) if frm>0 else 1; fo=int(0.35*SR)
        x[:fi]*=np.linspace(0,1,fi); x[-fo:]*=np.linspace(1,0,fo)
        i=int(a*SR); seg[i:i+len(x)]+=x[:N-i]
    elif kind=='x':
        xcue(ep,a,ln)
    elif kind=='freeze':
        whoosh(a-0.2,0.8,0.5); add(a,bell(880,2.5,1.2),0.12)
        for d in (0.5,1.4,2.3,3.2): heart(a+d,0.6)
    elif kind=='card':
        pass
    else:
        for j,n2 in enumerate(['C4','E4','G4','C5']): add(a+0.3+j*0.5,piano(NOTE[n2],4.0),0.14)
    at=a+round(ln*30)/30
# card chords (three cards, in order)
at=0.0; c=0
chords=[['A2','E3','A3','C4','E4'],['F3','C4','A3','E4','C4'],['A2','C4','E4','G4','A4']]
for kind,ep,frm,ln in FILM:
    a=round(at*30)/30
    if kind=='card':
        for j,n2 in enumerate(chords[c]): add(a+0.25+j*0.45,piano(NOTE[n2],3.5),0.16)
        if c==0: rain(a,ln,0.03)
        if c==1: [tick(a+0.4+d,0.15) for d in range(4)]
        if c==2: add(a+2.4,bell(1300,0.6,0.15),0.08)
        c+=1
    at=a+round(ln*30)/30
sfx=out/ max(1e-6,np.abs(out).max())*0.25
mix=seg+sfx
pk=np.abs(mix).max(); mix=mix/pk*min(pk,0.6) if pk>0.6 else mix
print('dur',at,'peak',np.abs(mix).max())
with wave.open('progress/film_audio.wav','wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix,-1,1)*32767).astype(np.int16).tobytes())
