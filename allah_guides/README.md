# حين يسوقك الله إلى المكان الصحيح — WHEN ALLAH GUIDES YOUR PATH

A two-episode 9:16 watercolor 2D short, drawn entirely in code (SVG frames rasterized in headless Chromium, encoded with FFmpeg).

| Episode | Title | Narration | Output |
|---|---|---|---|
| EP01 | السفرة اللي ما مشت مثل ما خططوا | `assets/audio/voice_B.mp3` (84.114 s) | `output/ALLAH_GUIDES_YOUR_PATH_EP01_Final.mp4` |
| EP02 | لم تكن صدفة | `assets/audio/voice_A.mp3` (99.970 s) | `output/ALLAH_GUIDES_YOUR_PATH_EP02_Final.mp4` |

## Pipeline
1. `python3 tools/transcribe.py`: word-level timing map of each narration (`assets/audio/*.json`). The narration is never altered.
2. `node src/world/layers.js`: pre-renders the static watercolor background layers.
3. `node src/render.js ep1|ep2 shots 1 4`: renders every shot to `build/<ep>/video_silent.mp4` (1080×1920, 30 fps, H.264).
4. `python3 src/audio/sfx.py ep1|ep2`: synthesizes a subtle effects bed (birds, water, insects, engines, footsteps, mud, goats; no music), ducked under the untouched narration.
5. `ffmpeg -i build/<ep>/video_silent.mp4 -i build/<ep>/mix.wav -c:v copy -c:a aac -b:a 192k -t <narration duration> output/…mp4`

## Code map
- `src/characters/`: Hind (approved V5 face, summer outfit), the parametric family/villager factory, and the two goats (fixed designs).
- `src/world/`: nature (sky, mountains, streams, mud, grass, insects), vehicles, background layers.
- `src/scenes/`: camera/parallax kit and shared stage sets (vista, road, car interior, picnic spot, mud site).
- `src/ep1.js`, `src/ep2.js`: shot-by-shot timelines aligned with the narration.
