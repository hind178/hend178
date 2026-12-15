# «أسيل وسُهى» — soft procedural piano + room tone bed per episode. Narration is mixed in unchanged by ffmpeg.
import sys, numpy as np, wave
EP=int(sys.argv[1]); DUR={1:113.6,2:99.8,3:129.0,4:121.9}[EP]
exec(open('sfx_head.py').read().replace('DUR=104.4','DUR=%s'%DUR))
A2,C3,D3,E3,F2,G2=110.0,130.8,146.8,164.8,87.3,98.0
A3,B3,C4,D4,E4,F4,G4,A4,B4,C5_=220,246.9,261.6,293.7,329.6,349.2,392,440,493.9,523.3
CH={'Am':(A2,[A3,C4,E4,A4]),'F':(F2,[A3,C4,F4,A4]),'C':(C3,[G4,C4,E4,C5_]),'G':(G2,[B3,D4,G4,B4]),'Em':(E3,[B3,E4,G4,B4]),'Dm':(D3,[A3,D4,F4,A4])}
PC={}
def pn(f,sec):
    key=(round(f,1),sec)
    if key not in PC: PC[key]=piano(f,sec)
    return PC[key]
music=np.zeros(N,np.float32)
def mus(t,sig,g):
    i=int(t*SR); j=min(N,i+len(sig))
    if i<N: music[i:j]+=sig[:j-i]*g
def play_chord(t,name,g,arp=0.42,bright=1.0):
    b,tri=CH[name]; mus(t,pn(b,4.0),g*0.9); mus(t,pn(b*2,3.0),g*0.35)
    for i,f in enumerate(tri): mus(t+0.12+i*arp,pn(f,3.0),g*0.5*bright)
def section(a,b,prog,bar,g,bright=1.0):
    t=a;i=0
    while t<b-0.5: play_chord(t,prog[i%len(prog)],g,bright=bright); t+=bar;i+=1
def curve(pts):
    tt=np.arange(N)/SR; return np.interp(tt,[p[0] for p in pts],[p[1] for p in pts]).astype(np.float32)
if EP==1:
    section(0,8.4,['Am','Em'],4.0,0.12,0.5)
    section(8.4,34.5,['C','G','Am','F'],3.0,0.18,1.0)
    section(34.5,68.1,['Am','F','C','G'],3.2,0.16,0.8)
    section(68.1,92.5,['Am','Em','F','Am'],3.6,0.14,0.6)
    section(92.5,102.0,['C','G','F','C'],2.4,0.18,1.1)
    section(102.0,111.6,['Dm','Am'],3.6,0.12,0.4)
    gcurve=curve([(0,0),(1,0.8),(8,0.8),(9,1),(100,1),(102,0.6),(111.6,0.5),(111.85,0),(DUR,0)])
    amb(0,111.8,0.05)
    for i in range(7): step(4.0+i*0.32,0.25)
    rustle(6.4,0.6,0.25); tap(6.6,0.3)
    for i in range(6): step(97.6+i*0.28,0.3)
    chime(93.6,[C5,E5,G5],0.12,0.1)
elif EP==2:
    section(0,5.4,['C','G'],2.6,0.14,0.8)
    section(14.8,42.3,['Am','Dm','Em','Am'],3.8,0.12,0.5)
    section(42.3,71.0,['Dm','Am','F','Em'],3.6,0.12,0.5)
    section(71.0,79.9,['C','G','Am','F'],2.6,0.17,1.0)
    section(79.9,98.4,['Am','Dm','Am','Em'],3.6,0.13,0.45)
    gcurve=curve([(0,0),(1,0.8),(5.3,0.8),(6,0),(14.6,0),(16,0.7),(98,0.7),(98.6,0)])
    amb(0,DUR,0.05)
    for i in range(5): step(3.3+i*0.28,0.3)
    for i in range(4): step(20.5+i*0.3,0.3)
    slam(48.2,0.3)
    for i in range(8): step(49.2+i*0.3,0.22)
    for i in range(6): buzz(87.6+i*0.6,0.2,0.12)
elif EP==3:
    section(0,29.9,['Am','Em','Dm','Am'],4.0,0.11,0.4)
    section(29.9,54.1,['Dm','Am','Em','Am'],3.8,0.11,0.4)
    section(54.1,72.2,['F','C','Dm','Am'],3.4,0.13,0.6)
    section(74.4,99.5,['Am','Dm','Em','Am'],4.0,0.1,0.35)
    section(99.5,104.8,['C','G','Am','F'],1.3,0.14,0.8)
    section(104.8,127.3,['Am','F','Dm','Em'],3.4,0.12,0.5)
    gcurve=curve([(0,0),(1.5,0.8),(72.1,0.8),(72.3,0),(74.4,0),(75.5,0.8),(127,0.8),(127.8,0)])
    amb(0,DUR,0.05); rain(47.2,7,0.05)
    knock(59.3,0.4); knock(59.7,0.35)
    for i in range(12): buzz(105.5+i*0.9,0.18,0.12)
    ding(119.1,0.18)
else:
    section(0,18.9,['Am','Em','F','Am'],3.8,0.11,0.4)
    section(18.9,27.7,['C','G','Am','F'],2.2,0.13,0.9)
    section(27.7,40.9,['Am','Dm'],3.6,0.1,0.4)
    section(40.9,54.3,['F','C','Dm','Am'],4.4,0.1,0.7)
    section(54.3,73.7,['C','G','Am','F'],3.4,0.13,0.7)
    section(73.7,104.6,['F','C','G','Am'],3.2,0.15,0.9)
    section(104.6,120.6,['Am','F','C','G'],3.8,0.12,0.6)
    gcurve=curve([(0,0),(1.5,0.8),(120,0.8),(121,0)])
    amb(0,DUR,0.05)
    for i in range(6): buzz(1.5+i*0.9,0.18,0.12)
    knock(15.4,0.4); knock(15.8,0.35); knock(16.2,0.3)
    chime(41.0,[E5,G5,C6],0.25,0.08)
music*=gcurve
for d,gg in ((0.083,0.35),(0.131,0.28),(0.197,0.2)):
    kk=int(d*SR); music[kk:]+=music[:-kk]*gg
mix=out+music
mix/=max(1e-6,np.abs(mix).max()); mix*=0.6
w=wave.open(f'bed{EP}.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
print('ok',EP,len(mix)/SR)
