# Reel Finance 01 — Tata Steel × APL Apollo Deal

Instagram Reel, vertical 9:16 (1080 × 1920), 30 fps, 108.27 seconds
(1 minute 48 seconds, matching the voiceover audio).

Two visual versions exist side by side so Mukesh can compare:

1. **Numbered-slide UI-card style** (remade 2026-12-27): each slide
   has a "01 - CHAPTER" label, one big headline, and a clean
   code-built UI card — calculation table, stake bar, swap card,
   concerns checklist, stock-fall chart, SEBI search/review card,
   cancelled stamp, lessons checklist, comment/share/follow ending.
   No photos.
2. **Vox-style explainer** (added 2026-12-27 evening): off-white
   paper background, bold black typography, yellow highlighter
   sweeps over key words/numbers, real evidence photos in white
   frames with hand-drawn style circles/arrows/labels, document
   blocks with the key line highlighted, a self-drawing stock-fall
   chart, and cut-out collage pops. Photos are the same real
   internet photos as the first version (see
   `source/photo-sources.md`).

Same voiceover, same scene timings, same two caption versions in
both. Only the visual layer changes.

## Folder layout

```text
reel-finance-01/
  COMMANDS.txt         <- copy-paste commands (pull, install, render)
  source/
    script.md          <- script (Tenglish)
    audio/             <- voiceover: APL - TATA.wav
    photo-sources.md   <- photo sources/licences (Vox version)
  code/
    scenes.js            <- slide timings, chapters, headlines, card data, caption cues
    ReelFinance01.jsx    <- numbered-slide UI-card version
    voxScenes.js         <- Vox layer: photo, layout, annotation per scene
    ReelFinance01Vox.jsx <- Vox-style version
    download-photos.mjs  <- fetches Vox photos into public/ (run once)
```

The compositions are registered in the repository root `src/Root.jsx`,
which imports the code from `reel-finance-01/code/`. Audio is imported
directly from `reel-finance-01/source/audio/`.

## Four compositions

Numbered-slide UI-card style:

1. **Full captions** (`ReelFinance01FullCaptions`)
2. **Main captions only** (`ReelFinance01MainCaptions`)

Vox style:

3. **Vox full captions** (`ReelFinance01VoxFullCaptions`)
4. **Vox main captions only** (`ReelFinance01VoxMainCaptions`)

Full captions = every spoken line as word-by-word captions, synced
to the voiceover pauses. Main captions = only the main lines: the
hook, ₹28,000 crores, 26.38% stake, the businesses/shares swap,
main problem, huge debt + dilution, expensive valuation, investor
concerns, 21% / 8.5% stock fall, SEBI review, December 1 revised
deal, acquisition cancelled + risk removed, stake continues with
revised structure, the three lessons, and the closing line.

All four use the same 17 scenes and audio.

## Commands

See `COMMANDS.txt` in this folder — copy one block at a time, run
from the repository root (the folder that contains `package.json`).
Short version:

```sh
git pull
npm install
npm run render:reel01-full
npm run render:reel01-main
node reel-finance-01/code/download-photos.mjs
npm run render:reel01-vox-full
npm run render:reel01-vox-main
```

Outputs: `out/reel-finance-01-full-captions.mp4`,
`out/reel-finance-01-main-captions.mp4`,
`out/reel-finance-01-vox-full-captions.mp4` and
`out/reel-finance-01-vox-main-captions.mp4`.

The Vox version uses real photos. They are not committed to the
repository (binary files cannot be pushed through Muse's GitHub
tool), so run the `download-photos.mjs` step once before rendering
Vox — it needs internet and saves the photos into
`public/reel-finance-01/photos/`. After that, Vox renders offline.

## How the timing was done

The voiceover was analysed for silences/pauses (ffmpeg silencedetect).
Slide and caption boundaries sit on the actual pauses between spoken
phrases, matched line by line to `source/script.md` — not spread
proportionally. See the comment at the top of `code/scenes.js`.
All numbers on the cards come from the script; nothing was invented.
