import json, numpy as np, wave
from faster_whisper import WhisperModel
w0 = wave.open("n16.wav"); a = np.frombuffer(w0.readframes(w0.getnframes()), np.int16).astype(np.float32)/32768
m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=4)
segs, info = m.transcribe(a, language="ar", word_timestamps=True, vad_filter=False, beam_size=5)
out = []
for s in segs:
    d = {"s": s.start, "e": s.end, "t": s.text, "w": [[w.start, w.end, w.word] for w in (s.words or [])]}
    out.append(d); print(f"{s.start:7.2f} {s.end:7.2f} {s.text}", flush=True)
json.dump(out, open("tr.json", "w"), ensure_ascii=False)
