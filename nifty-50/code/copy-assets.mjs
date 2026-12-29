// Copies Mukesh's uploaded Nifty 50 audio + images from the
// "Nifty 50 " folder (note trailing space) and the company DP logos from
// the separate "Nifty 50" folder (no trailing space) into public/nifty-50/
// with simple file names Remotion can load via staticFile().
// Run once after git pull, from the repository root:
//   node nifty-50/code/copy-assets.mjs
import {copyFile, mkdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const source = path.join(repoRoot, 'Nifty 50 ');
const dpSource = path.join(repoRoot, 'Nifty 50');
const dest = path.join(repoRoot, 'public', 'nifty-50');

const files = [
  ['Audio/Nifty 50.wav', 'audio.wav'],
  ['Img/Nifty 50.jpeg', 'img/nifty-index.jpg'],
  ['Img/50 companies list.jpeg', 'img/companies-list.jpg'],
  ['Img/Sector wise.jpeg', 'img/sector-wise.jpg'],
  ['Img/top 5 companies.jpeg', 'img/top-5.jpg'],
  ['Img/Companies by weighted.jpeg', 'img/companies-weighted.jpg'],
  ['Img/Index funds.jpeg', 'img/index-funds.jpg'],
  ['Img/Nifty 50 ETF.jpeg', 'img/etf.jpg'],
];

// Company DP logos (his file names kept as uploaded in the repo).
const dpFiles = [
  ['Img/hdfc-bank-.png', 'img/hdfc.png'],
  ['Img/icici-bank--600.png', 'img/icici.png'],
  ['Img/Relaince industries.png', 'img/reliance.png'],
  ['Img/Airtel.png', 'img/airtel.png'],
  ['Img/L&T.avif', 'img/lt.avif'],
];

await mkdir(path.join(dest, 'img'), {recursive: true});
for (const [from, to] of files) {
  await copyFile(path.join(source, from), path.join(dest, to));
  console.log('copied', to);
}
for (const [from, to] of dpFiles) {
  await copyFile(path.join(dpSource, from), path.join(dest, to));
  console.log('copied', to);
}
console.log('Done. Assets ready in public/nifty-50/');
