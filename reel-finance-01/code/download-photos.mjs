// Downloads the 17 scene photos into ../source/photos/ (01.jpg … 17.jpg).
//
// Why this script exists: Muse's GitHub tool cannot push binary photo
// files, so the photos are not committed to the repository. The render
// code loads each photo from its stable source URL (see scenes.js), so
// rendering works without this script — but running it once saves local
// copies in source/photos/ for organisation/offline keeping.
//
// Run from the repository root:
//   node reel-finance-01/code/download-photos.mjs

import {mkdir, writeFile} from 'node:fs/promises';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {SCENES} from './scenes.js';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, '..', 'source', 'photos');

await mkdir(outDir, {recursive: true});

for (const scene of SCENES) {
  const res = await fetch(scene.photoUrl);
  if (!res.ok) {
    throw new Error(`Failed to download ${scene.photo}: HTTP ${res.status}`);
  }
  const bytes = Buffer.from(await res.arrayBuffer());
  // JPEG magic bytes check, so an error page is never saved as a photo.
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    throw new Error(`Downloaded ${scene.photo} is not a JPEG image`);
  }
  await writeFile(join(outDir, scene.photo), bytes);
  console.log(`${scene.photo}  ${(bytes.length / 1024).toFixed(0)} KB`);
}

console.log(`Done. ${SCENES.length} photos saved to source/photos/`);
