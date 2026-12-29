import json, sys, time
from faster_whisper import WhisperModel
t=time.time()
m=WhisperModel(sys.argv[1], device="cpu", compute_type="int8", cpu_threads=4)
import numpy as np, subprocess
aud=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i","a16.wav","-f","f32le","-ac","1","-ar","16000","-"],capture_output=True).stdout,dtype=np.float32)
segs,info=m.transcribe(aud, language="ar", word_timestamps=True, vad_filter=True, beam_size=5,
    initial_prompt="حكاية هند وهدى. هند أختي الصغيرة. باللهجة العراقية.")
out=[]
for s in segs:
    out.append({"a":round(s.start,2),"b":round(s.end,2),"t":s.text.strip(),"w":[[round(w.start,2),round(w.end,2),w.word] for w in s.words]})
    print(f"[{s.start:7.2f}-{s.end:7.2f}] {s.text.strip()}", flush=True)
json.dump(out,open(sys.argv[2],"w"),ensure_ascii=False,indent=1)
print("DONE", time.time()-t)
