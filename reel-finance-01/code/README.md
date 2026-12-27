# Reel Finance 01 - Code

Remotion code for the Tata Steel × APL Apollo reel (1080 × 1920, 9:16,
30 fps, 3249 frames = 108.27s, matching the voiceover).

Remade 2026-12-27 in the numbered-slide UI-card editing style:
"01 - CHAPTER" label, one big headline, a code-built UI card per
slide, word-by-word captions. No photos — the old photo version and
its download step are replaced (`download-photos.mjs` is kept only
as a leftover and is not needed).

## Files

- `scenes.js` — the 17 slides: start/end seconds (from voiceover
  pause analysis), chapter label, headline, accent colour, card
  type/data, and caption cues. Each cue has `main: true` if it also
  appears in the main-captions version, and an optional shorter
  `mainText`. All card numbers come from `../source/script.md`.
- `ReelFinance01.jsx` — the component. Imports the audio from
  `../source/audio/`. Card types: rows/calculation table, stake bar,
  swap, warning, valuation gauge, checklist, stock-fall chart,
  search/review, calendar, cancelled stamp, toggle, final + CTA.
  Exports `ReelFinance01FullCaptions` and `ReelFinance01MainCaptions`.

The compositions are registered in the repository root `src/Root.jsx`.

## Design notes

- Dark background, white UI card, accent colour per slide.
- Segmented slide progress + chapter pill + headline below the
  Instagram top safe zone (~250px); captions above the bottom safe
  zone; card values animate with the voice (count-up numbers, rows
  and checklist items appearing, toggle switching, stamp landing).
- Key numbers/terms are highlighted yellow in captions; the spoken
  word is highlighted as the voice reaches it.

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
