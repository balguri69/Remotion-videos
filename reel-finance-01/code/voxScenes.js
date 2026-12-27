// Reel Finance 01 — Vox-style explainer treatment data.
//
// Timings, headlines and caption cues are shared with the numbered-slide
// version (scenes.js) — same voiceover, same 17 pause-synced scenes.
// This file only adds the Vox layer per scene: which evidence photo to
// show, how to annotate it, and which layout to use.
//
// Photos are the same real internet photos as the first version
// (16 Pexels + 1 Wikimedia Commons Tata Steel Jamshedpur, CC BY-SA 4.0,
// credited on screen). Sources/licences: ../source/photo-sources.md.
// Binary photos cannot be committed through Muse's GitHub tool, so
// they are not in the repository. Run
// `node reel-finance-01/code/download-photos.mjs` once (needs internet)
// to fetch them into public/reel-finance-01/photos/ at the repo root,
// where the Vox render loads them from. photoUrl below is the stable
// source URL each photo is fetched from.

import {SCENES} from './scenes.js';

const pexels = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400`;

// layout: photo | bignumber | stake | swap | warning | doc |
//         checklist | chart | calendar | cancelled | final
// annotate: hand-drawn style label drawn over the photo
// highlight: headline word(s) that get the yellow marker sweep
const VOX = [
  {
    layout: 'photo',
    photo: '01.jpg',
    photoUrl: pexels(41449998),
    highlight: 'CONFUSION!',
    annotate: 'the market, confused',
    note: '1 deal · 2 companies',
  },
  {
    layout: 'photo',
    photo: '02.jpg',
    photoUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Tata_Steel_Jamshedpur_2.jpg/1920px-Tata_Steel_Jamshedpur_2.jpg',
    credit: 'Photo: Kharbaan Ghaltaan, CC BY-SA 4.0, via Wikimedia Commons',
    highlight: 'APL APOLLO',
    annotate: 'Tata Steel, Jamshedpur',
    note: 'deal announced',
  },
  {
    layout: 'bignumber',
    photo: '03.jpg',
    photoUrl: pexels(8803230),
    highlight: '28,000 CRORE',
    annotate: 'two Tata Steel businesses',
  },
  {
    layout: 'stake',
    photo: '04.jpg',
    photoUrl: pexels(8470836),
    highlight: '26.38%',
    annotate: 'promoters → Tata Steel',
  },
  {
    layout: 'swap',
    photo: '05.jpg',
    photoUrl: pexels(7414284),
    highlight: 'SHARES',
  },
  {
    layout: 'warning',
    photo: '06.jpg',
    photoUrl: pexels(6937862),
    highlight: 'PROBLEM',
    annotate: 'here is the twist',
  },
  {
    layout: 'doc',
    photo: '07.jpg',
    photoUrl: pexels(5849563),
    highlight: 'DEBT',
    annotate: 'the loan agreement',
    docTitle: 'How the acquisition gets paid for',
    docLines: [
      ['APL Apollo raises', 'HUGE DEBT'],
      ['To repay, it may issue', 'NEW SHARES'],
      ['Existing owners get', 'DILUTED'],
    ],
  },
  {
    layout: 'photo',
    photo: '08.jpg',
    photoUrl: pexels(8715791),
    highlight: 'EXPENSIVE',
    annotate: 'worth this much?',
    note: 'investors: valuation looks expensive',
  },
  {
    layout: 'checklist',
    photo: '09.jpg',
    photoUrl: pexels(5833241),
    highlight: 'CONCERNS',
    listTitle: 'What investors were worried about',
  },
  {
    layout: 'chart',
    photo: '10.jpg',
    photoUrl: pexels(38963051),
    highlight: 'FALL',
    chartTitle: 'Share price reaction',
  },
  {
    layout: 'doc',
    photo: '11.jpg',
    photoUrl: pexels(7735699),
    highlight: 'SEBI',
    annotate: 'under the microscope',
    docTitle: 'The deal goes under review',
    docLines: [
      ['Proxy advisors raise', 'CONCERNS'],
      ['SEBI asks for an', 'EXPLANATION'],
      ['Deal status:', 'UNDER REVIEW'],
    ],
  },
  {
    layout: 'calendar',
    photo: '12.jpg',
    photoUrl: pexels(8112180),
    highlight: 'REVISED',
    annotate: 'a new handshake',
  },
  {
    layout: 'cancelled',
    photo: '13.jpg',
    photoUrl: pexels(29224600),
    highlight: 'CANCELLED',
    annotate: 'this part is off',
  },
  {
    layout: 'photo',
    photo: '14.jpg',
    photoUrl: pexels(12951634),
    highlight: 'CONTINUES',
    annotate: 'APL Apollo pipes',
    note: 'stake continues — revised structure',
  },
  {
    layout: 'checklist',
    photo: '15.jpg',
    photoUrl: pexels(5425609),
    highlight: '3 LESSONS',
    listTitle: 'Three lessons from this deal',
  },
  {
    layout: 'checklist',
    photo: '16.jpg',
    photoUrl: pexels(32845683),
    highlight: 'SHAREHOLDERS.',
    listTitle: 'Remember these three',
  },
  {
    layout: 'final',
    photo: '17.jpg',
    photoUrl: pexels(1040157),
    highlight: 'STRUCTURE',
    annotate: 'structure is the strategy',
  },
];

export const VOX_SCENES = SCENES.map((scene, i) => ({...scene, vox: VOX[i]}));
