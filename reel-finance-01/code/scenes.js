// Reel Finance 01 — Tata Steel x APL Apollo deal.
//
// Timing method: the voiceover (source/audio/APL - TATA.wav, 108.27s) was
// analysed with ffmpeg silencedetect (noise=-35dB, min silence 0.25s).
// The recording has clear ~0.8s pauses between sentences and shorter pauses
// at phrase breaks inside sentences. Every scene/caption boundary below is
// placed at one of those detected pause boundaries, matched to the script
// line spoken there — timings are NOT spread proportionally. Two long
// sentences with no internal pause (scenes 7b and 11) are split into two
// caption cues at the phrase midpoint so captions stay readable.
//
// start/end are seconds from the start of the audio.
// photoUrl is the stable source URL the render loads the photo from
// (Muse's GitHub tool cannot push binary photo files, so the photos
// are not committed; run code/download-photos.mjs to also save them
// into source/photos/ locally. Sources/licences: source/photo-sources.md).
// cue.main = true means the cue also appears in the MainCaptions version;
// cue.mainText, when present, is the shorter main-caption wording.

export const FPS = 30;
export const AUDIO_DURATION_SECONDS = 108.27;
export const DURATION_IN_FRAMES = Math.ceil(AUDIO_DURATION_SECONDS * FPS); // 3249

export const SCENES = [
  {
    start: 0,
    end: 6.76,
    photo: '01.jpg',
    photoUrl:
      'https://images.pexels.com/photos/41449998/pexels-photo-41449998.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'CORPORATE DEAL',
    headline: 'MASSIVE\nCONFUSION!',
    cues: [
      {start: 0, end: 1.68, text: 'Oka corporate deal…'},
      {start: 1.68, end: 3.16, text: 'rendu companies…'},
      {
        start: 3.16,
        end: 6.76,
        text: 'kaani market lo matram massive confusion!',
        main: true,
      },
    ],
  },
  {
    start: 6.76,
    end: 12.06,
    photo: '02.jpg',
    photoUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Tata_Steel_Jamshedpur_2.jpg/1920px-Tata_Steel_Jamshedpur_2.jpg',
    kicker: 'THE DEAL',
    headline: 'TATA STEEL ×\nAPL APOLLO',
    credit: 'Photo: Kharbaan Ghaltaan, CC BY-SA 4.0, via Wikimedia Commons',
    cues: [
      {
        start: 6.76,
        end: 10.69,
        text: 'Tata Steel and APL Apollo madhya announce ayina deal',
      },
      {start: 10.69, end: 12.06, text: 'gurinchi meeku telusa?'},
    ],
  },
  {
    start: 12.06,
    end: 19.68,
    photo: '03.jpg',
    photoUrl:
      'https://images.pexels.com/photos/8803230/pexels-photo-8803230.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'ORIGINAL PLAN',
    headline: '28,000 CRORE\nPLAN',
    cues: [
      {
        start: 12.06,
        end: 15.59,
        text: 'Original plan prakaram, APL Apollo approximately ₹28,000 crores ki',
        main: true,
        mainText: 'APL Apollo: ₹28,000 crores ki',
      },
      {
        start: 15.59,
        end: 19.68,
        text: 'Tata Steel ki sambandhinchina rendu businesses acquire cheyyali anukundi.',
        main: true,
        mainText: 'Tata Steel rendu businesses acquire cheyyali',
      },
    ],
  },
  {
    start: 19.68,
    end: 27.06,
    photo: '04.jpg',
    photoUrl:
      'https://images.pexels.com/photos/8470836/pexels-photo-8470836.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'SAME TIME',
    headline: '26.38%\nSTAKE',
    cues: [
      {
        start: 19.68,
        end: 23.38,
        text: 'Ade time lo Tata Steel, APL Apollo promoters daggara unna',
      },
      {
        start: 23.38,
        end: 27.06,
        text: '26.38% stake ni acquire cheyyali anukundi.',
        main: true,
      },
    ],
  },
  {
    start: 27.06,
    end: 33.28,
    photo: '05.jpg',
    photoUrl:
      'https://images.pexels.com/photos/7414284/pexels-photo-7414284.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'ANTE…',
    headline: 'BUSINESSES FOR\nSHARES',
    cues: [
      {start: 27.06, end: 27.75, text: 'Ante'},
      {
        start: 27.75,
        end: 30.23,
        text: 'APL Apollo Tata businesses ni konali…',
        main: true,
      },
      {
        start: 30.23,
        end: 33.28,
        text: 'Tata Steel APL Apollo shares ni konali!',
        main: true,
      },
    ],
  },
  {
    start: 33.28,
    end: 36.17,
    photo: '06.jpg',
    photoUrl:
      'https://images.pexels.com/photos/6937862/pexels-photo-6937862.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'TWIST',
    headline: 'MAIN\nPROBLEM',
    cues: [
      {
        start: 33.28,
        end: 36.17,
        text: 'Kaani ikkade main problem start ayyindi.',
        main: true,
      },
    ],
  },
  {
    start: 36.17,
    end: 46.48,
    photo: '07.jpg',
    photoUrl:
      'https://images.pexels.com/photos/5849563/pexels-photo-5849563.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'PROBLEM 1',
    headline: 'HUGE\nDEBT',
    cues: [
      {
        start: 36.17,
        end: 40.57,
        text: 'Ee acquisition kosam APL Apollo huge debt raise cheyyalsi vachindi.',
        main: true,
        mainText: 'Huge debt raise cheyyalsi vachindi',
      },
      {
        start: 40.57,
        end: 43.6,
        text: 'Debt repay cheyyadaniki new shares issue chesthe',
      },
      {
        start: 43.6,
        end: 46.48,
        text: 'existing shareholders ownership dilute avuthundi.',
        main: true,
        mainText: 'New shares = ownership dilution',
      },
    ],
  },
  {
    start: 46.48,
    end: 50.92,
    photo: '08.jpg',
    photoUrl:
      'https://images.pexels.com/photos/8715791/pexels-photo-8715791.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'PROBLEM 2',
    headline: 'EXPENSIVE\nVALUATION?',
    cues: [
      {
        start: 46.48,
        end: 50.92,
        text: 'Inka acquisition valuation kuda investors ki expensive ga anipinchindi.',
        main: true,
        mainText: 'Valuation investors ki expensive ga anipinchindi',
      },
    ],
  },
  {
    start: 50.92,
    end: 58.73,
    photo: '09.jpg',
    photoUrl:
      'https://images.pexels.com/photos/5833241/pexels-photo-5833241.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'INVESTORS',
    headline: 'MULTIPLE\nCONCERNS',
    cues: [
      {start: 50.92, end: 52.18, text: 'Promoters exit,', main: true},
      {start: 52.18, end: 53.05, text: 'high debt,', main: true},
      {start: 53.05, end: 54.4, text: 'equity dilution,', main: true},
      {start: 54.4, end: 55.77, text: 'corporate governance…', main: true},
      {
        start: 55.77,
        end: 58.73,
        text: 'ila investors ki multiple concerns vachayi.',
        main: true,
      },
    ],
  },
  {
    start: 58.73,
    end: 68.66,
    photo: '10.jpg',
    photoUrl:
      'https://images.pexels.com/photos/38963051/pexels-photo-38963051.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'MARKET REACTION',
    headline: 'STOCK\nFALL',
    cues: [
      {
        start: 58.73,
        end: 61.1,
        text: 'Market reaction kuda negative ga undi.',
        main: true,
      },
      {
        start: 61.1,
        end: 64.87,
        text: 'APL Apollo stock approximately 21% fall ayyindi.',
        main: true,
      },
      {
        start: 64.87,
        end: 68.66,
        text: 'Tata Steel stock kuda around 8.5% decline ayyindi.',
        main: true,
      },
    ],
  },
  {
    start: 68.66,
    end: 74.71,
    photo: '11.jpg',
    photoUrl:
      'https://images.pexels.com/photos/7735699/pexels-photo-7735699.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'REVIEW',
    headline: 'SEBI\nREVIEW',
    cues: [
      {
        start: 68.66,
        end: 71.7,
        text: 'Finally, proxy advisors concerns raise cheyyadam,',
      },
      {
        start: 71.7,
        end: 74.71,
        text: 'SEBI explanation adagadam tho deal review loki vellindi.',
        main: true,
        mainText: 'SEBI explanation adagadam tho deal review loki vellindi',
      },
    ],
  },
  {
    start: 74.71,
    end: 77.75,
    photo: '12.jpg',
    photoUrl:
      'https://images.pexels.com/photos/8112180/pexels-photo-8112180.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'DECEMBER 1',
    headline: 'REVISED\nDEAL',
    cues: [
      {
        start: 74.71,
        end: 77.75,
        text: 'December 1 na revised deal announce ayyindi.',
        main: true,
      },
    ],
  },
  {
    start: 77.75,
    end: 86.54,
    photo: '13.jpg',
    photoUrl:
      'https://images.pexels.com/photos/29224600/pexels-photo-29224600.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'REVISED PLAN',
    headline: 'ACQUISITION\nCANCELLED',
    cues: [
      {
        start: 77.75,
        end: 81.79,
        text: 'Ippudu APL Apollo Tata businesses ni acquire cheyyadam cancel ayyindi.',
        main: true,
        mainText: 'APL Apollo acquisition cancel ayyindi',
      },
      {
        start: 81.79,
        end: 86.54,
        text: 'So, company meeda padaboye huge debt and dilution risk remove ayyayi.',
        main: true,
        mainText: 'Huge debt + dilution risk remove ayyayi',
      },
    ],
  },
  {
    start: 86.54,
    end: 92.72,
    photo: '14.jpg',
    photoUrl:
      'https://images.pexels.com/photos/12951634/pexels-photo-12951634.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'BUT…',
    headline: 'STAKE\nCONTINUES',
    cues: [
      {
        start: 86.54,
        end: 90.79,
        text: 'Tata Steel matram APL Apollo lo stake acquire cheyyadam continue chestundi,',
        main: true,
        mainText: 'Tata Steel stake acquire cheyyadam continue chestundi',
      },
      {
        start: 90.79,
        end: 92.72,
        text: 'but revised structure tho.',
        main: true,
      },
    ],
  },
  {
    start: 92.72,
    end: 95.42,
    photo: '15.jpg',
    photoUrl:
      'https://images.pexels.com/photos/5425609/pexels-photo-5425609.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'LESSONS',
    headline: '3\nLESSONS',
    cues: [
      {
        start: 92.72,
        end: 95.42,
        text: 'Ee deal manaki three lessons chepthundi:',
        main: true,
      },
    ],
  },
  {
    start: 95.42,
    end: 102.99,
    photo: '16.jpg',
    photoUrl:
      'https://images.pexels.com/photos/32845683/pexels-photo-32845683.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'REMEMBER',
    headline: 'GROWTH.\nDEBT.\nSHAREHOLDERS.',
    cues: [
      {
        start: 95.42,
        end: 98.16,
        text: 'Growth kosam any price pay cheyyakudadhu.',
        main: true,
      },
      {
        start: 98.16,
        end: 100.09,
        text: 'Debt sustainable ga undali.',
        main: true,
      },
      {
        start: 100.09,
        end: 102.99,
        text: 'Minority shareholders interests protect cheyyali.',
        main: true,
      },
    ],
  },
  {
    start: 102.99,
    end: 108.27,
    photo: '17.jpg',
    photoUrl:
      'https://images.pexels.com/photos/1040157/pexels-photo-1040157.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'FINAL POINT',
    headline: 'DEAL STRUCTURE\nMATTERS!',
    cues: [
      {
        start: 102.99,
        end: 105.9,
        text: 'Corporate finance lo deal announce cheyyadam important kaadu…',
        main: true,
      },
      {
        start: 105.9,
        end: 108.27,
        text: 'deal structure ela undi anedi chala important!',
        main: true,
      },
    ],
  },
];
