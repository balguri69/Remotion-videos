# Reel Finance 01 - Code

Remotion code for the Tata Steel × APL Apollo reel (1080 × 1920, 9:16,
30 fps, 3249 frames = 108.27s, matching the voiceover).

## Files

- `scenes.js` — the 17 scenes: start/end seconds (from voiceover pause
  analysis), photo, kicker, headline, and caption cues. Each cue has
  `main: true` if it also appears in the main-captions version, and an
  optional shorter `mainText`.
- `ReelFinance01.jsx` — the component. Imports the audio from
  `../source/audio/`; photos load from stable source URLs in
  `scenes.js` because Muse's GitHub tool cannot push binary photo
  files. Exports `ReelFinance01FullCaptions` and
  `ReelFinance01MainCaptions`.
- `download-photos.mjs` — run once after pulling to save the 17 photos
  into `../source/photos/` locally:
  `node reel-finance-01/code/download-photos.mjs`

The compositions are registered in the repository root `src/Root.jsx`.

## Design notes

- Photo full-bleed with slow zoom/pan and a dark gradient.
- Kicker + headline below the Instagram top safe zone (~250px);
  captions above the bottom safe zone (~350px); progress bar at 256px.
- Key numbers/terms (₹28,000 crores, 26.38%, 21%, 8.5%, December 1,
  SEBI) are highlighted yellow in captions.

## Render commands

See `../README.md` for the full copy-paste command list. Short version,
from the repository root:

### Render full captions

```sh
npm run render:reel01-full
```

### Render main captions only

```sh
npm run render:reel01-main
```
