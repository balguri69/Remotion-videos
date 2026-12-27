# Reel Finance 01 — Tata Steel × APL Apollo Deal

Instagram Reel, vertical 9:16 (1080 × 1920), 30 fps, 108.27 seconds
(1 minute 48 seconds, matching the voiceover audio).

**Remade 2026-12-27 in the numbered-slide UI-card editing style**
(the style Mukesh asked to use for his finance reels): each slide has
a "01 - CHAPTER" label, one big headline, and a clean code-built UI
card — calculation table, stake bar, swap card, concerns checklist,
stock-fall chart, SEBI search/review card, cancelled stamp, lessons
checklist, and a comment/share/follow ending. Card values animate
with the voice (numbers count up, rows appear, toggle switches).
**No photos are used anymore** — the old photo version is replaced,
and the photo-download step is no longer needed.

Same voiceover, same scene timings, same two caption versions as
before. Only the visual layer changed.

## Folder layout

```text
reel-finance-01/
  COMMANDS.txt         <- copy-paste commands (pull, install, render)
  source/
    script.md          <- script (Tenglish)
    audio/             <- voiceover: APL - TATA.wav
    photos/            <- old version only, no longer used by the code
    photo-sources.md   <- old version only
  code/
    scenes.js          <- slide timings, chapters, headlines, card data, caption cues
    ReelFinance01.jsx  <- the Remotion component (both versions)
```

The compositions are registered in the repository root `src/Root.jsx`,
which imports the code from `reel-finance-01/code/`. Audio is imported
directly from `reel-finance-01/source/audio/`.

## Two versions

1. **Full captions** (`ReelFinance01FullCaptions`) — every spoken line
   appears as word-by-word captions, synced to the voiceover pauses.
2. **Main captions only** (`ReelFinance01MainCaptions`) — only the main
   lines: the hook, ₹28,000 crores, 26.38% stake, the businesses/shares
   swap, main problem, huge debt + dilution, expensive valuation,
   investor concerns, 21% / 8.5% stock fall, SEBI review, December 1
   revised deal, acquisition cancelled + risk removed, stake continues
   with revised structure, the three lessons, and the closing line.

Both versions use the same 17 slides and audio. Only the caption
layer changes.

## Commands

See `COMMANDS.txt` in this folder — copy one block at a time, run
from the repository root (the folder that contains `package.json`).
Short version:

```sh
git pull
npm install
npm run render:reel01-full
npm run render:reel01-main
```

Outputs: `out/reel-finance-01-full-captions.mp4` and
`out/reel-finance-01-main-captions.mp4`.

## How the timing was done

The voiceover was analysed for silences/pauses (ffmpeg silencedetect).
Slide and caption boundaries sit on the actual pauses between spoken
phrases, matched line by line to `source/script.md` — not spread
proportionally. See the comment at the top of `code/scenes.js`.
All numbers on the cards come from the script; nothing was invented.
