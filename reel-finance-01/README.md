# Reel Finance 01

Instagram Reel finance video, vertical 9:16 (1080 x 1920).

This one folder holds everything for this video: the source files and the
Remotion code Muse writes for it. Pull the repository in VS Code, then
run/render from the repository root.

## Folder layout

```text
reel-finance-01/
  source/
    script.md        <- Mukesh: paste the full script here
    audio/           <- Mukesh: upload the voiceover audio here
    photos/          <- Muse: real photos found from the internet
    photo-sources.md <- Muse: where each photo came from
  code/              <- Muse: Remotion code for this reel
```

## Workflow (agreed 2026-12-27)

Mukesh uploads only two things:

1. **Script** - paste the full script into `source/script.md`, one line or
   one idea per line, in the same order as the voiceover. Mark main lines
   with ** at the start (see the template in that file).
2. **Audio** - put the voiceover file in `source/audio/`
   (for example `voiceover.mp3` or `voiceover.wav`).

Then tell Muse the source is ready. Muse will:

1. Split the script into scenes.
2. Find a real photo for each scene from the internet - Pexels first, then
   Pixabay / Unsplash; for a specific company, factory or logo, the
   company's official site or Wikimedia Commons with its licence checked.
   No AI-generated images, to save time and credits.
3. Download the photos into `source/photos/` named in scene order
   (`01.jpg`, `02.jpg`, ...), preferring portrait, high-resolution images,
   and record each photo's source in `source/photo-sources.md`.
4. Write the Remotion code in `code/` and push everything to GitHub.
5. Mukesh pulls in VS Code and renders.

Avoid random Google Images downloads: many are copyrighted or watermarked.

## Two versions to build from the same source

1. **Full captions** - every spoken line appears as captions, synced to
   the voiceover.
2. **Main captions only** - only the main/important lines, numbers and
   key points appear as captions; the rest is voiceover + visuals.

Both versions use the same scenes, photos and audio. Only the caption
layer changes.
