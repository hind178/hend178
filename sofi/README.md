# Sofi World — two 2D animated shorts

| Folder | Contents |
|---|---|
| `01_Mysterious_Note/` | «الورقة الغامضة»: final MP4, cover PNG, Arabic SRT, captions and titles, separate VO files (ElevenLabs) |
| `02_Precious_Gift/` | «أغلى هدية»: same set |
| `source/` | full source: rigs (`src/zahraa/Rig.tsx`, characters `sw*`), props (`src/sofi/Props.tsx`), episode shell (`src/sofi/Ep.tsx`), shot lists (`StoryA.tsx`, `StoryB.tsx`), covers (`Cover.tsx`), VO timing (`vo.json`), audio scripts (`progress/sofi/`), music and SFX (`public/sofi/sfx/`) |

Render (Remotion 4): `npx remotion render src/index.ts SWStoryA out.mp4 --muted`, then `progress/sofi/run_mix.sh` to add voice, music and SFX.
Specs: 1080×1920, 30 fps, H.264 + AAC, Arabic subtitles burned in, «Sofi World» watermark, «قصة خيالية • رسوم متحركة» tag.
