# «Hind, Zari and Pari» — quiet room ambience, pencil/paper SFX and a soft piano bed under the unchanged narration.
import sys, numpy as np, wave
EP=int(sys.argv[1]); DUR={1:101.7,2:110.9}[EP]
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
def chord(t,name,g,arp=0.42,bright=1.0):
    b,tri=CH[name]; mus(t,pn(b,4.0),g*0.8); mus(t,pn(b*2,3.0),g*0.3)
    for i,f in enumerate(tri): mus(t+0.1+i*arp,pn(f,3.0),g*0.4*bright)
def section(a,b,prog,bar,g,bright=1.0):
    t=a;i=0
    while t<b-0.5: chord(t,prog[i%len(prog)],g,bright=bright); t+=bar;i+=1
def curve(pts):
    tt=np.arange(N)/SR; return np.interp(tt,[p[0] for p in pts],[p[1] for p in pts]).astype(np.float32)
def write(a,b,g=0.035):   # pencil on paper: short strokes
    t=a
    while t<b-0.2:
        d=0.25+rng.random()*0.35; scratch(t,d,g); t+=d+0.12+rng.random()*0.25
room=lambda: amb(0,DUR,0.03)   # quiet room tone all through
if EP==1:
    room()
    section(0,15.6,['C','G','Am','F'],3.0,0.12,0.8)
    section(15.6,29.6,['F','C','G','C'],2.6,0.13,1.0)      # arrival, twins, dinner
    section(29.6,50.9,['Am','F','C','G'],3.2,0.11,0.6)     # the lesson, the hesitation
    chord(51.0,'Am',0.07,bright=0.4); chord(54.7,'F',0.07,bright=0.4)  # the question: almost silent, no drama
    section(59.4,79.4,['C','Em','F','G'],3.0,0.12,0.8)     # Hind smiles, memory, welcome
    section(79.4,97.0,['F','C','Dm','G'],2.6,0.11,0.7)     # the blank sheet
    chord(97.0,'Am',0.1,bright=0.6); chord(99.4,'F',0.09,bright=0.5)
    gcurve=curve([(0,0),(0.6,0.9),(50.6,0.9),(51.0,0.45),(59.2,0.45),(59.6,0.9),(100.4,0.9),(101.6,0),(DUR,0)])
    write(0.3,5.4); write(5.6,7.0,0.025); write(11.0,11.6,0.02); write(29.8,33.2); write(33.3,33.7,0.025)
    knock(15.75,0.25); knock(16.05,0.22); rustle(16.2,1.2,0.08)
    for i in range(7): step(16.9+i*0.36,0.10)
    for i in range(10): step(19.9+i*0.2,0.09)
    tap(26.0,0.05); tap(26.6,0.05); rustle(28.2,0.9,0.12); rustle(28.5,0.8,0.1)
    tap(8.0,0.05); tap(43.3,0.06)                         # pen / pencil laid down
    rustle(80.0,2.3,0.14); tap(84.0,0.04)
    chime(61.0,[C5,E5,G5],0.12,0.07); chime(65.2,[G5,E5,C5],0.12,0.05)
else:
    room()
    section(0,10.0,['Am','F','C','G'],2.6,0.11,0.6)
    section(10.0,38.2,['C','G','Am','F'],3.2,0.11,0.7)      # Hind explains — calm
    section(38.2,63.0,['F','C','G','Am'],3.2,0.10,0.6)
    section(63.0,79.5,['Am','F','C','G'],3.0,0.11,0.7)
    section(79.5,101.9,['C','Em','F','G'],2.8,0.12,0.9)     # the sisters, back to the notebook
    section(101.9,110.0,['F','G','C','C'],2.4,0.13,1.0)
    chord(108.6,'C',0.1,bright=0.6)
    gcurve=curve([(0,0),(0.5,0.9),(109.6,0.9),(110.8,0),(DUR,0)])
    write(4.35,5.75,0.04); write(7.1,8.6,0.04)              # the triangle, then the four-sided shape
    tap(38.9,0.06); rustle(90.7,1.2,0.12)
    write(102.2,106.8,0.03)
    chime(9.8,[E5,G5],0.14,0.04)
music*=gcurve
for d,gg in ((0.083,0.3),(0.131,0.24),(0.197,0.16)):
    kk=int(d*SR); music[kk:]+=music[:-kk]*gg
mix=out+music
mix/=max(1e-6,np.abs(mix).max()); mix*=0.6
st=np.stack([mix,mix],1); pcm=(st*32767).astype(np.int16)
w=wave.open('bed%d.wav'%EP,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes()); w.close(); print('bed',EP)
