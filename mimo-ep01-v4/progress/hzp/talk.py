import json
# (from, to, who) — speech ranges; words whose midpoint falls inside are spoken by `who`
R = {1: [(36.6,40.3,'z'),(42.0,42.7,'h'),(42.9,45.4,'z'),(45.6,47.8,'h'),(51.1,54.7,'z'),(56.7,59.3,'p'),(65.4,70.2,'h'),(72.1,76.6,'h'),(77.0,79.2,'z'),(83.2,88.4,'h'),(90.2,93.4,'z')],
     2: [(4.3,9.8,'z'),(11.5,17.9,'h'),(19.3,21.5,'p'),(21.8,37.9,'h'),(39.9,42.7,'z'),(43.0,49.7,'h'),(50.0,54.9,'h'),(54.95,59.2,'z'),(59.5,62.6,'h'),(64.5,69.3,'z'),(69.7,79.2,'h'),(81.1,85.1,'p'),(86.4,90.2,'h'),(92.6,97.1,'z'),(99.9,101.8,'h'),(107.1,109.7,'z')]}
out = []
for ep in (1, 2):
    W = [w for s in json.load(open(f'a{ep}.json')) for w in s['words']]
    segs = []
    for r in R[ep]:
        if isinstance(r[0], str):
            # skip the narrator's lead-in words
            key = r[0].split()[0]; i = next(i for i, w in enumerate(W) if key.lower() in w[0].lower() and w[1] > (17 if ep == 2 and key == 'Pari' else 84))
            a = W[i + 2][1] - 0.01; b = r[1]
        else: a, b = r[0], r[1]
        for w in W:
            m = (w[1] + w[2]) / 2
            if a <= m <= b: segs.append((round(w[1], 2), round(w[2] - 0.03, 2), r[2]))
    out.append(f"export const TALK{ep}: [number, number, 'h' | 'z' | 'p'][] = {json.dumps(segs)};")
open('/home/user/mimo-v4/src/hzp/talk.ts', 'w').write('// word-level speech timing from the narration (faster-whisper), per speaker. Narrator lines are not lip-synced.\n' + '\n'.join(out) + '\n')
print(open('/home/user/mimo-v4/src/hzp/talk.ts').read()[:900])
