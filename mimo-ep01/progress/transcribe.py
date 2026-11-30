import json
from faster_whisper import WhisperModel
m = WhisperModel("turbo", device="cpu", compute_type="int8")
import wave, numpy as np
w=wave.open("progress/narr16k.wav"); a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype("float32")/32768
segs, info = m.transcribe(a, word_timestamps=True, beam_size=5, vad_filter=False)
out = {"language": info.language, "segments": []}
for s in segs:
    out["segments"].append({"start": round(s.start,2), "end": round(s.end,2), "text": s.text,
        "words": [{"w": w.word, "s": round(w.start,2), "e": round(w.end,2)} for w in s.words]})
    print(f"{s.start:6.2f}-{s.end:6.2f} {s.text}", flush=True)
json.dump(out, open("progress/transcript.json","w"), ensure_ascii=False, indent=1)
