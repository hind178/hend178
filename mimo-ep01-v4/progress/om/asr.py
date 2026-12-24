import sys, subprocess, numpy as np
from faster_whisper import WhisperModel
raw=subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout
a=np.frombuffer(raw,np.int16).astype(np.float32)/32768
m=WhisperModel('medium',compute_type='int8')
for s in m.transcribe(a,language='ar',beam_size=5)[0]: print(f"{s.start:.2f}-{s.end:.2f} {s.text}")
