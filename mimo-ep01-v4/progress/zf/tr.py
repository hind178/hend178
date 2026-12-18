import json, wave, numpy as np, sys
from faster_whisper import WhisperModel
m = WhisperModel("turbo", device="cpu", compute_type="int8")
for n in (1,2):
    w = wave.open(f"progress/zf/a{n}_16k.wav"); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype("float32")/32768
    segs,_ = m.transcribe(a, language="ar", word_timestamps=True, beam_size=5)
    out=[]
    print("=== FILE",n, flush=True)
    for s in segs:
        out.append({"start":round(s.start,2),"end":round(s.end,2),"text":s.text,"words":[[x.word,round(x.start,2),round(x.end,2)] for x in s.words]})
        print(f"{s.start:6.2f}-{s.end:6.2f} {s.text}", flush=True)
    json.dump(out, open(f"progress/zf/a{n}.json","w"), ensure_ascii=False, indent=1)
