// Downloads the 17 scene photos into public/reel-finance-01/photos/
// at the repository root (01.jpg … 17.jpg), where the Vox render
// loads them from via staticFile().
//
// Why this script exists: Muse's GitHub tool cannot push binary photo
// files, so the photos are not committed to the repository. The render
// Run this once before rendering the Vox version (needs internet).
// After that, rendering works offline.
//
// Run from the repository root:
//   node reel-finance-01/code/download-photos.mjs

import {mkdir, writeFile} from 'node:fs/promises';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {VOX_SCENES} from './voxScenes.js';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, '..', '..', 'public', 'reel-finance-01', 'photos');

await mkdir(outDir, {recursive: true});

for (const scene of VOX_SCENES) {
  const res = await fetch(scene.vox.photoUrl);
  if (!res.ok) {
    throw new Error(`Failed to download ${scene.vox.photo}: HTTP ${res.status}`);
  }
  const bytes = Buffer.from(await res.arrayBuffer());
  // JPEG magic bytes check, so an error page is never saved as a photo.
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    throw new Error(`Downloaded ${scene.vox.photo} is not a JPEG image`);
  }
  await writeFile(join(outDir, scene.vox.photo), bytes);
  console.log(`${scene.vox.photo}  ${(bytes.length / 1024).toFixed(0)} KB`);
}

console.log(`Done. ${VOX_SCENES.length} photos saved to public/reel-finance-01/photos/`);
