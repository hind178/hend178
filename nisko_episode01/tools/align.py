# Align the script lines to the narration using pauses (silencedetect) + character-length weighting.
import json,re,subprocess,sys
A="assets/audio/narration.mp3"
D=float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",A],capture_output=True,text=True).stdout)
r=subprocess.run(["ffmpeg","-hide_banner","-i",A,"-af","silencedetect=noise=-38dB:d=0.33","-f","null","-"],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r"silence_start: ([\d.]+)",r)]; en=[float(x) for x in re.findall(r"silence_end: ([\d.]+)",r)]
if en and (not st or en[0]<st[0]): lead=en.pop(0)
else: lead=0.0
speech=[]; prev=lead
for s,e in zip(st,en): speech.append((prev,s)); prev=e
if prev<D-0.2: speech.append((prev,D))
lines=open("tools/script.txt",encoding="utf8").read().strip().split("\n")
for i,(a,b) in enumerate(speech): print(f"seg{i:2d} {a:6.2f}-{b:6.2f} ({b-a:4.2f})")
json.dump({"duration":D,"speech":speech,"lines":lines},open("build/speech.json","w"),ensure_ascii=False,indent=1)
