# Reel Finance 01 - Code

Remotion code for the Tata Steel × APL Apollo reel (1080 × 1920, 9:16,
30 fps, 3249 frames = 108.27s, matching the voiceover).

Two visual versions share the same timings/captions:

- Numbered-slide UI-card style (2026-12-27): "01 - CHAPTER" label,
  one big headline, a code-built UI card per slide, no photos.
- Vox-style explainer (2026-12-27 evening): off-white paper
  background, bold black type, yellow highlighter sweeps, annotated
  evidence photos, document blocks, self-drawing chart.

## Files

- `scenes.js` — the 17 slides: start/end seconds (from voiceover
  pause analysis), chapter label, headline, accent colour, card
  type/data, and caption cues. Each cue has `main: true` if it also
  appears in the main-captions version, and an optional shorter
  `mainText`. All card numbers come from `../source/script.md`.
- `ReelFinance01.jsx` — numbered-slide version. Imports the audio
  from `../source/audio/`. Card types: rows/calculation table, stake
  bar, swap, warning, valuation gauge, checklist, stock-fall chart,
  search/review, calendar, cancelled stamp, toggle, final + CTA.
  Exports `ReelFinance01FullCaptions` and `ReelFinance01MainCaptions`.
- `voxScenes.js` — Vox layer per scene: layout, evidence photo
  (file name + stable source URL), annotation label, headline word
  to highlight, document/checklist text. Merged over `scenes.js`.
- `ReelFinance01Vox.jsx` — Vox version. Layouts: annotated photo,
  big number, stake bar, swap diagram, warning, document block,
  checklist, self-drawing chart, calendar, cancelled stamp, final
  + CTA. Photos load via `staticFile()` from
  `public/reel-finance-01/photos/` at the repo root. Exports
  `ReelFinance01VoxFullCaptions` and `ReelFinance01VoxMainCaptions`.
- `download-photos.mjs` — fetches the 17 Vox photos from their
  source URLs into `public/reel-finance-01/photos/` (run once,
  needs internet; photos are not committed to the repo).

The compositions are registered in the repository root `src/Root.jsx`.

## Design notes

Numbered-slide version: dark background, white UI card, accent
colour per slide, segmented slide progress.

Vox version: off-white paper background with a faint grid, bold
black uppercase headlines with a yellow marker sweep over the key
word, chapter label highlighted at top, evidence photos in white
frames (slight rotation, hard shadow) with red hand-drawn style
circle/arrow/label annotations, document blocks with the key phrase
highlighted, checklist items highlighted in sequence, stock-fall
lines that draw themselves, minimal black progress bar, small photo
credit under the Tata Steel Jamshedpur photo (CC BY-SA 4.0).

Both: headline below the Instagram top safe zone, captions above
the bottom safe zone, values animate with the voice, spoken caption
word highlighted yellow.

## Render commands

See `../COMMANDS.txt` for the full copy-paste command list. Short
version, from the repository root:

### Render full captions

```sh
npm run render:reel01-full
```

### Render main captions only

```sh
npm run render:reel01-main
```

### Download Vox photos (once, before Vox renders)

```sh
node reel-finance-01/code/download-photos.mjs
```

### Render Vox full captions

```sh
npm run render:reel01-vox-full
```

### Render Vox main captions only

```sh
npm run render:reel01-vox-main
```
