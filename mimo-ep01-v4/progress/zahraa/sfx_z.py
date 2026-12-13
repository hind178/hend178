# «زهراء» — procedural music + ambience bed. The narration is NOT touched here; it is mixed in unchanged by ffmpeg.
import sys, numpy as np, wave
EP=int(sys.argv[1]); DUR={1:92.7,2:90.4}[EP]
exec(open('sfx_head.py').read().replace('DUR=104.4','DUR=%s'%DUR))
A2,C3,D3,E3,F2,G2=110.0,130.8,146.8,164.8,87.3,98.0
A3,B3,C4,D4,E4,F4,G4,A4,B4,C5_=220,246.9,261.6,293.7,329.6,349.2,392,440,493.9,523.3
CH={'Am':(A2,[A3,C4,E4,A4]),'F':(F2,[A3,C4,F4,A4]),'C':(C3,[G4,C4,E4,C5_]),'G':(G2,[B3,D4,G4,B4]),'Em':(E3,[B3,E4,G4,B4]),'Dm':(D3,[A3,D4,F4,A4])}
PC={}
def pn(f,sec):
    key=(round(f,1),sec)
    if key not in PC: PC[key]=piano(f,sec)
    return PC[key]
def mus(t,sig,g):
    i=int(t*SR); j=min(N,i+len(sig)); music[i:j]+=sig[:j-i]*g
def play_chord(t,name,g,arp=0.42,bright=1.0):
    b,tri=CH[name]; mus(t,pn(b,4.0),g*0.9); mus(t,pn(b*2,3.0),g*0.35)
    for i,f in enumerate(tri): mus(t+0.12+i*arp,pn(f,3.0),g*0.5*bright)
def section(a,b,prog,bar,g,bright=1.0):
    t=a;i=0
    while t<b-0.5: play_chord(t,prog[i%len(prog)],g,bright=bright); t+=bar;i+=1
def curve(pts):
    tt=np.arange(N)/SR; return np.interp(tt,[p[0] for p in pts],[p[1] for p in pts]).astype(np.float32)
if EP==1:
    section(0.0,9.9,['Am','F','C','G'],2.4,0.16,0.8)
    section(9.9,38.3,['C','G','Am','F'],2.8,0.2,1.0)
    section(38.3,72.3,['Am','Em','F','C'],3.4,0.17,0.7)
    section(72.3,92.6,['F','G','Am','Am'],3.8,0.17,0.6)
    gcurve=curve([(0,0),(1.5,1),(38,1),(41.4,0.35),(43.4,0.7),(85,0.8),(92.6,0)])
    amb(0,DUR,0.06)
    for n in range(5): tap(9.86+1.15*(n+1),0.25)
    for i in range(7): step(15.58+i*0.31,0.35)
    rustle(18.0,0.9,0.25)
    for i in range(5): step(25.0+i*0.3,0.3)
    rustle(27.3,0.6,0.3)
    rain(30.2,1.3,0.05)
    for i in range(4): step(34.4+i*0.3,0.35)
    for i in range(7): step(43.3+i*0.3,0.3)
    for i in range(7): tick(48.5+i*0.22,0.08)
    rain(50.0,1.6,0.06); scratch(51.6,1.6,0.03)
    rain(53.3,1.9,0.04); rain(55.2,1.5,0.03)
    chime(56.7,[C5,E5,G5],0.16,0.12)
    for i in range(7): step(58.4+i*0.3,0.28)
    tick(61.6,0.12); rustle(63.6,1.2,0.2)
    for i in range(4): tick(66.6+i*1.5,0.06)
    heart(78.0,0.18); heart(80.5,0.14); heart(83.0,0.1)
else:
    section(0.0,10.3,['Am','F','C','G'],2.6,0.15,0.7)
    section(10.3,26.5,['Am','Em','F','C'],3.2,0.16,0.7)
    section(26.5,31.4,['Dm','Am'],2.6,0.12,0.5)
    section(36.7,45.6,['Am','F'],4.0,0.1,0.4)
    section(45.6,50.6,['C','G','Am','F'],1.25,0.2,1.2)
    section(50.6,60.9,['Am','F','C','G'],3.0,0.14,0.7)
    section(60.9,74.1,['C','G','Am','F'],2.6,0.19,1.0)
    section(74.1,80.2,['F','Am'],3.0,0.14,0.6)
    section(80.2,90.3,['F','G','C','C'],2.6,0.18,0.9)
    gcurve=curve([(0,0),(1.5,1),(26.5,1),(31.3,0.25),(31.76,0),(36.4,0),(37.5,0.6),(45.4,0.6),(45.8,1),(87.8,1),(90.3,0)])
    amb(0,DUR,0.06)
    for i in range(6): tick(10.6+i*0.25,0.08)
    rain(14.9,1.7,0.06); rustle(16.8,1.2,0.25); rustle(22.8,1.5,0.25)
    chime(45.62,[C5,E5,G5,C6],0.14,0.1)
    for i in range(4): step(60.9+i*0.3,0.3)
    tick(62.2,0.1); tap(64.0,0.15)
    for i in range(3): step(70.6+i*0.25,0.25)
    rain(71.7,2.3,0.04); chime(75.5,[E5,G5,C6],0.2,0.07)
    for i in range(9): step(80.8+i*0.32,0.28)
    rustle(84.0,1.2,0.25)
music*=gcurve
for d,gg in ((0.083,0.35),(0.131,0.28),(0.197,0.2)):
    kk=int(d*SR); music[kk:]+=music[:-kk]*gg
mix=out+music
mix/=max(1e-6,np.abs(mix).max()); mix*=0.6
w=wave.open(f'bed{EP}.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
print('ok',EP,len(mix)/SR)
