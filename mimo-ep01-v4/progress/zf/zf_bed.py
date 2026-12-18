# «زهراء وصديقتها زهراء» — soft procedural piano bed + light SFX per episode (narration mixed in unchanged by ffmpeg).
import sys, numpy as np, wave
EP=int(sys.argv[1]); C1=70.9; DUR={1:71.6,2:79.1,3:C1+79.1}[EP]  # 3 = full film (EP1 to 70.9 s, then EP2)
src=open('sfx_head.py').read(); src=src[:src.index('music=np.zeros')] if 'music=np.zeros' in src else src
exec(src.replace('DUR=104.4','DUR=%s'%DUR))
F2,G2,A2,C3,D3,E3=87.3,98.0,110.0,130.8,146.8,164.8
A3,B3,C4,D4,E4,F4,G4,A4,B4,C5_,D5,E5_=220,246.9,261.6,293.7,329.6,349.2,392,440,493.9,523.3,587.3,659.3
CH={'C':(C3,[E4,G4,C5_,E5_]),'G':(G2,[D4,G4,B4,D5]),'Am':(A2,[E4,A4,C5_,E5_]),'F':(F2,[C4,F4,A4,C5_]),'Em':(E3,[B3,E4,G4,B4]),'Dm':(D3,[D4,F4,A4,D5])}
PC={}
def pn(f,sec):
    key=(round(f,1),sec)
    if key not in PC: PC[key]=piano(f,sec)
    return PC[key]
music=np.zeros(N,np.float32)
def mus(t,sig,g):
    i=int(t*SR); j=min(N,i+len(sig))
    if i<N: music[i:j]+=sig[:j-i]*g
def chord(t,name,g,arp=0.38,bright=1.0):
    b,tri=CH[name]; mus(t,pn(b,4.0),g*0.8); mus(t,pn(b*2,3.0),g*0.3)
    for i,f in enumerate(tri): mus(t+0.1+i*arp,pn(f,3.0),g*0.45*bright)
def section(a,b,prog,bar,g,bright=1.0):
    t=a;i=0
    while t<b-0.5: chord(t,prog[i%len(prog)],g,bright=bright); t+=bar;i+=1
def curve(pts):
    tt=np.arange(N)/SR; return np.interp(tt,[p[0] for p in pts],[p[1] for p in pts]).astype(np.float32)
OFF=[0.0]
_section, _chord, _amb, _chime, _rustle, _step, _tap = section, chord, amb, chime, rustle, step, tap
def section(a,b,*r,**kw): _section(a+OFF[0],b+OFF[0],*r,**kw)
def chord(t,*r,**kw): _chord(t+OFF[0],*r,**kw)
def amb(t,*r,**kw): _amb(t+OFF[0],*r,**kw)
def chime(t,*r,**kw): _chime(t+OFF[0],*r,**kw)
def rustle(t,*r,**kw): _rustle(t+OFF[0],*r,**kw)
def step(t,*r,**kw): _step(t+OFF[0],*r,**kw)
def tap(t,*r,**kw): _tap(t+OFF[0],*r,**kw)
def ep1(o=0.0):
    section(0,9.4,['C','G','Am','F'],2.4,0.15,0.9)          # wedding
    section(9.4,28.0,['Am','F','C','G'],3.2,0.13,0.6)       # childhood wish
    section(28.0,55.6,['C','Em','F','G'],2.8,0.15,0.9)      # school friendship
    section(55.6,61.4,['F','C','Dm','G'],2.0,0.13,0.6)      # the dress, the old wish
    section(61.4,70.4,['C','G','Am','F'],2.3,0.15,1.0)      # wedding: understanding
    chord(70.5,'Am',0.12,bright=0.5)
    global gcurve
    gcurve=curve([(0,0),(0.8,0.9),(70.4,0.9),(71.5,0),(DUR,0)])
    amb(0,9.5,0.04); amb(61.3,10.2,0.04)
    chime(9.3,[C5,E5,G5],0.12,0.08); chime(59.4,[E5,G5,C6],0.12,0.08)
    rustle(39.2,0.8,0.18); rustle(41.0,0.6,0.15)
    for i in range(8): step(42.9+i*0.32,0.14)
    for i in range(4): tap(29.0+i*0.9,0.06)
def ep2(o=0.0):
    section(0,14.0,['C','G','Am','F'],2.4,0.15,0.9)
    section(14.0,28.1,['C','Em','F','G'],2.8,0.13,0.7)
    section(28.1,47.8,['F','C','G','Am'],2.6,0.15,1.0)
    section(47.8,63.0,['Am','F','C','G'],2.8,0.13,0.7)
    section(63.0,72.0,['C','G','Am','F'],2.3,0.15,1.0)
    section(72.0,78.0,['F','G','C','C'],2.0,0.16,1.1)
    chord(78.0,'C',0.12,bright=0.6)
    global gcurve
    gcurve=curve([(0,0),(0.6,0.9),(77.9,0.9),(79.0,0),(DUR,0)])
    amb(0,14.1,0.04); amb(28.0,19.9,0.04); amb(63.0,16.0,0.04)
    chime(13.9,[C5,E5,G5],0.12,0.08); chime(47.7,[E5,G5,C6],0.12,0.08); chime(72.1,[C5,E5,G5,C6],0.15,0.09)
    for i in range(8): step(16.7+i*0.32,0.14)
    rustle(54.0,0.8,0.15)
if EP==1: ep1()
elif EP==2: ep2()
else:
    g1=ep1(); OFF[0]=C1; g2=ep2()
    tt=np.arange(N)/SR
    gcurve=np.where(tt<C1, np.interp(tt,[0,0.8,C1],[0,0.9,0.9]), np.interp(tt-C1,[0,77.9,79.0],[0.9,0.9,0])).astype(np.float32)
music*=gcurve
for d,gg in ((0.083,0.35),(0.131,0.28),(0.197,0.2)):
    kk=int(d*SR); music[kk:]+=music[:-kk]*gg
mix=out+music
mix/=max(1e-6,np.abs(mix).max()); mix*=0.6
st=np.stack([mix,mix],1); pcm=(st*32767).astype(np.int16)
w=wave.open('bed%d.wav'%EP,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes()); w.close(); print('bed',EP)
