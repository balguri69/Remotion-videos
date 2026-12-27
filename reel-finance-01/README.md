# Reel Finance 01 — Tata Steel × APL Apollo Deal

Instagram Reel, vertical 9:16 (1080 × 1920), 30 fps, 108.27 seconds
(1 minute 48 seconds, matching the voiceover audio).

This one folder holds everything for this video: source files and the
Remotion code. The compositions are registered in the repository root
`src/Root.jsx`, which imports the code from `reel-finance-01/code/`.
Audio is imported directly from `reel-finance-01/source/audio/`. The
photos could not be pushed to GitHub as binary files through Muse's
GitHub tool (tested 2026-12-27: they landed as base64 text and were
removed), so the render code loads each photo from its stable source
URL in `code/scenes.js`. Rendering works after pull + install; one
extra command below also saves the photos into `source/photos/`
locally.

## Folder layout

```text
reel-finance-01/
  source/
    script.md          <- script (Tenglish)
    audio/             <- voiceover: APL - TATA.wav
    photos/            <- 01.jpg … 17.jpg after download step (see below)
    photo-sources.md   <- where each photo came from + licence
  code/
    scenes.js          <- scene timings, headlines, caption cues
    ReelFinance01.jsx  <- the Remotion component (both versions)
```

## Two versions

1. **Full captions** (`ReelFinance01FullCaptions`) — every spoken line
   appears as captions, synced to the voiceover pauses.
2. **Main captions only** (`ReelFinance01MainCaptions`) — only the main
   lines: the hook, ₹28,000 crores, 26.38% stake, the businesses/shares
   swap, main problem, huge debt + dilution, expensive valuation,
   investor concerns, 21% / 8.5% stock fall, SEBI review, December 1
   revised deal, acquisition cancelled + risk removed, stake continues
   with revised structure, the three lessons, and the closing line.

Both versions use the same 17 scenes, photos and audio. Only the
caption layer changes.

---

## Commands — copy one block at a time

Run all commands from the repository root folder in the VS Code
terminal (the folder that contains `package.json`).

### 1. Pull the latest code

```sh
git pull
```

### 2. Install packages (first time, or after package.json changes)

```sh
npm install
```

You need Node.js installed. The first render also downloads a headless
Chrome automatically — that is normal, let it finish.

### 3. Download the scene photos into source/photos/

```sh
node reel-finance-01/code/download-photos.mjs
```

Saves `01.jpg` … `17.jpg` into `reel-finance-01/source/photos/`.
(Rendering loads the same photos from their source URLs, so this step
is for keeping local copies — but run it once so the folder is
complete.)

### 4. Preview in Remotion Studio (optional)

```sh
npm run studio
```

Opens Remotion Studio in the browser. Pick
`ReelFinance01FullCaptions` or `ReelFinance01MainCaptions` on the
left and scrub the timeline.

### 5. Render the full-captions version

```sh
npm run render:reel01-full
```

Output: `out/reel-finance-01-full-captions.mp4`

### 6. Render the main-captions version

```sh
npm run render:reel01-main
```

Output: `out/reel-finance-01-main-captions.mp4`

---

## How the timing was done

The voiceover was analysed for silences/pauses (ffmpeg silencedetect).
Scene and caption boundaries sit on the actual pauses between spoken
phrases, matched line by line to `source/script.md` — not spread
proportionally. See the comment at the top of `code/scenes.js`.

## Photos

Real internet photos only, no AI-generated images: 16 from Pexels
(Pexels License) and 1 Tata Steel Jamshedpur photo from Wikimedia
Commons (CC BY-SA 4.0, credit shown on screen in that scene). Full
list with source pages in `source/photo-sources.md`.
