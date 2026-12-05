import sys, json, subprocess, numpy as np
from faster_whisper import WhisperModel
m = WhisperModel(sys.argv[1], device='cpu', compute_type='int8', cpu_threads=4)
for name in sys.argv[2:]:
    pcm = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',name,'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout, np.float32)
    segs, info = m.transcribe(pcm, language='ar', word_timestamps=True, beam_size=5, vad_filter=False)
    out = []
    for s in segs:
        out.append({'a': round(s.start,2), 'b': round(s.end,2), 'text': s.text.strip(), 'words': [[round(w.start,2), round(w.end,2), w.word] for w in s.words]})
        print(f"{s.start:7.2f}-{s.end:7.2f} {s.text}", flush=True)
    json.dump(out, open(name.replace('.mp3', '.json'), 'w'), ensure_ascii=False, indent=1)
