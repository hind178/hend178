# MIMO EP01 — v2 (code-drawn)

Every character, room and prop is drawn in React/SVG (no supplied art used as images).
v1 (cut-out version) stays in ../mimo-ep01 as the backup.

- `src/Hind.tsx` adult Hind rig (hip/knee/ankle, shoulder/elbow, head, blink, gaze, smile)
- `src/Mimo.tsx` Mimo rig (tail, ears, eyes, front legs and paws, nibbling)
- `src/Room.tsx` brother's room, wardrobe, Mimo's house on top of the wardrobe
- `src/Preview.tsx` 10 s preview (narration 63.12–73.12 s)

Preview: `npm ci && npx remotion render src/index.ts Preview out/preview.mp4` (needs node_modules from `npm ci`).
