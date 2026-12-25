# Remotion Videos

Tutorial reels made with [Remotion](https://www.remotion.dev) — scenes,
animations and captions are React + CSS code, rendered to a vertical
1080×1920 MP4.

## Workflow

1. Prerna writes/updates the code and pushes it to this GitHub repo.
2. Munna pulls the code in VS Code and renders the MP4.
3. Corrections: Munna tells Prerna, she updates the code in GitHub,
   Munna pulls again.

## First-time setup (in VS Code terminal)

```sh
npm install
```

You need Node.js installed. The first render also downloads a headless
Chrome automatically.

## Preview while editing

```sh
npm run studio
```

Opens Remotion Studio in the browser. Pick the composition on the left,
scrub the timeline, and see changes live as the code changes.

## Render the test video

```sh
npm run render
```

Output: `out/test-reel.mp4` (1080×1920, 30fps, 6 seconds).

## Assets for real videos

Put voiceover audio and reference images in `public/assets/`. In code,
reference them with `staticFile('assets/your-file.mp3')` from `remotion`.

Each real video gets its own composition in `src/Root.jsx`, with one
scene per script line and captions timed to the audio.
