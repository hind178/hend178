import json, wave, numpy as np
from faster_whisper import WhisperModel
m = WhisperModel("turbo", device="cpu", compute_type="int8")
w = wave.open("progress/a2_16k.wav"); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype("float32") / 32768
segs, info = m.transcribe(a, language="ar", word_timestamps=True, beam_size=5)
wj=[]
out = []
for s in segs:
    out.append({"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text, "words": [[w.word, round(w.start,2), round(w.end,2)] for w in s.words]})
    print(f"{s.start:6.2f}-{s.end:6.2f} {s.text}", flush=True)
json.dump(out, open("progress/a2_tr.json", "w"), ensure_ascii=False, indent=1)
