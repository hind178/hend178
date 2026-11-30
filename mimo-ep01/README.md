# MIMO — Episode 01 (Remotion project)

2D watercolor cut-out animation built from the supplied character sheets and narration.

- `raw/` — original sheets as supplied
- `public/parts/` — cut-outs extracted from the sheets (`progress/extract.py`)
- `public/rig/` — Mimo rig layers: base + tail/head/paws (`progress/rig.py`)
- `public/bg/` — background plates (`progress/bg.py`; placeholders until the supplied paintings are swapped in)
- `public/audio/Mimo_EP01.mp3` — narration, used unchanged
- `src/` — Remotion composition (`Scenes.tsx` = scene timing from the transcript)
- `progress/` — transcript, scene map (`scenes.json`), SFX generator, mux script

## Build
```bash
npm ci
python3 progress/sfx.py                 # sound-effect bed
npx remotion render src/index.ts MimoEP01 out/video_noaudio.mp4 --codec h264 --crf 18 --muted
bash progress/mux.sh                    # -> out/MIMO_EP01_Final.mp4 (narration unchanged + SFX)
```
