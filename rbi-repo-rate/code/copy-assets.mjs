// Copies Mukesh's local RBI Repo Rate images + voiceover into
// public/rbi-repo-rate/ with simple names, and writes assets.json so the
// composition knows what exists. Missing files are skipped (text-card
// fallback, silent preview) instead of crashing Studio.
// Run once after git pull, from the repository root:
//   node rbi-repo-rate/code/copy-assets.mjs
import {copyFile, mkdir, readdir, writeFile, access} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const imgDir = path.join(repoRoot, 'rbi-repo-rate', 'Img');
const dest = path.join(repoRoot, 'public', 'rbi-repo-rate');

// His exact local file names (screenshot 2026-12-31) -> simple names.
const images = {
  sbi: 'SBI LOGO.jpg',
  hdfc: 'hdfc-bank-logo.png',
  icici: 'icici-logo.jpeg',
  rbi: 'rbi-logo.jpg',
  building: 'RBI building Mumbai.jpeg',
};
const simpleName = {
  sbi: 'sbi-logo.jpg',
  hdfc: 'hdfc-logo.png',
  icici: 'icici-logo.jpeg',
  rbi: 'rbi-logo.jpg',
  building: 'rbi-building.jpeg',
};

const exists = async (p) => { try { await access(p); return true; } catch { return false; } };

await mkdir(dest, {recursive: true});
const manifest = {images: {}, audio: null};

for (const [key, file] of Object.entries(images)) {
  const from = path.join(imgDir, file);
  if (await exists(from)) {
    await copyFile(from, path.join(dest, simpleName[key]));
    manifest.images[key] = simpleName[key];
    console.log('copied', simpleName[key]);
  } else {
    console.log('missing (text card will show):', file);
  }
}

// Voiceover: accept common names/locations.
const audioCandidates = [
  'rbi-repo-rate/voiceover.wav', 'rbi-repo-rate/voiceover.mp3', 'rbi-repo-rate/voiceover.m4a',
  'rbi-repo-rate/Audio/voiceover.wav', 'rbi-repo-rate/Audio/voiceover.mp3', 'rbi-repo-rate/Audio/voiceover.m4a',
  'rbi-repo-rate/audio.wav', 'rbi-repo-rate/audio.mp3',
];
for (const rel of audioCandidates) {
  const from = path.join(repoRoot, rel);
  if (await exists(from)) {
    const ext = path.extname(rel).toLowerCase();
    await copyFile(from, path.join(dest, `voiceover${ext}`));
    manifest.audio = `voiceover${ext}`;
    console.log('copied voiceover from', rel);
    break;
  }
}
if (!manifest.audio) {
  // Last try: any audio file directly inside rbi-repo-rate/
  try {
    const files = await readdir(path.join(repoRoot, 'rbi-repo-rate'));
    const found = files.find((f) => /\.(wav|mp3|m4a)$/i.test(f));
    if (found) {
      const ext = path.extname(found).toLowerCase();
      await copyFile(path.join(repoRoot, 'rbi-repo-rate', found), path.join(dest, `voiceover${ext}`));
      manifest.audio = `voiceover${ext}`;
      console.log('copied voiceover from rbi-repo-rate/' + found);
    }
  } catch {}
}
if (!manifest.audio) console.log('missing voiceover: video will preview silent. Add voiceover.wav to rbi-repo-rate/ and run this again.');

await writeFile(path.join(dest, 'assets.json'), JSON.stringify(manifest, null, 2));
console.log('Done. Assets ready in public/rbi-repo-rate/');
