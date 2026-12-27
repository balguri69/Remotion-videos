// Reel Finance 01 — Tata Steel x APL Apollo deal.
// Remade 2026-12-27 in the numbered-slide UI-card editing style:
// "01 - CHAPTER" label, one big headline, a code-built UI card per
// slide (calculation table, stake bar, swap card, checklist, stock
// chart, search/review card, cancelled stamp), word-by-word captions.
// No photos are used in this version.
//
// Timing method (unchanged from the first version): the voiceover
// (source/audio/APL - TATA.wav, 108.27s) was analysed with ffmpeg
// silencedetect (noise=-35dB, min silence 0.25s). Every scene/caption
// boundary sits at a detected pause boundary matched to the script
// line spoken there — timings are NOT spread proportionally.
// cue.main = true means the cue also appears in the MainCaptions
// version; cue.mainText, when present, is the shorter wording.
// All numbers/facts on the cards come from source/script.md.

export const FPS = 30;
export const AUDIO_DURATION_SECONDS = 108.27;
export const DURATION_IN_FRAMES = Math.ceil(AUDIO_DURATION_SECONDS * FPS); // 3249

export const SCENES = [
  {
    "start": 0,
    "end": 6.76,
    "chapter": "CORPORATE DEAL",
    "headline": "MASSIVE\nCONFUSION!",
    "accent": "#FFD60A",
    "card": {
      "type": "rows",
      "title": "Deal summary",
      "status": "ANNOUNCED",
      "rows": [
        [
          "Corporate deal",
          "1"
        ],
        [
          "Companies",
          "2"
        ],
        [
          "Market reaction",
          "CONFUSED",
          "warn"
        ]
      ]
    },
    "cues": [
      {
        "start": 0,
        "end": 1.68,
        "text": "Oka corporate deal…"
      },
      {
        "start": 1.68,
        "end": 3.16,
        "text": "rendu companies…"
      },
      {
        "start": 3.16,
        "end": 6.76,
        "text": "kaani market lo matram massive confusion!",
        "main": true
      }
    ]
  },
  {
    "start": 6.76,
    "end": 12.06,
    "chapter": "THE DEAL",
    "headline": "TATA STEEL ×\nAPL APOLLO",
    "accent": "#4CC9F0",
    "card": {
      "type": "rows",
      "title": "Deal announcement",
      "status": "ANNOUNCED",
      "rows": [
        [
          "Company 1",
          "Tata Steel"
        ],
        [
          "Company 2",
          "APL Apollo"
        ],
        [
          "Status",
          "Deal announced",
          "good"
        ]
      ]
    },
    "cues": [
      {
        "start": 6.76,
        "end": 10.69,
        "text": "Tata Steel and APL Apollo madhya announce ayina deal"
      },
      {
        "start": 10.69,
        "end": 12.06,
        "text": "gurinchi meeku telusa?"
      }
    ]
  },
  {
    "start": 12.06,
    "end": 19.68,
    "chapter": "ORIGINAL PLAN",
    "headline": "28,000 CRORE\nPLAN",
    "accent": "#FFD60A",
    "card": {
      "type": "calc",
      "title": "Original plan",
      "status": "APPROXIMATE",
      "bigValue": 28000,
      "bigPrefix": "₹",
      "bigSuffix": " cr",
      "bigLabel": "Two Tata Steel businesses",
      "rows": [
        [
          "Buyer",
          "APL Apollo"
        ],
        [
          "Businesses",
          "2"
        ],
        [
          "Total value",
          "≈ ₹28,000 cr",
          "warn"
        ]
      ]
    },
    "cues": [
      {
        "start": 12.06,
        "end": 15.59,
        "text": "Original plan prakaram, APL Apollo approximately ₹28,000 crores ki",
        "main": true,
        "mainText": "APL Apollo: ₹28,000 crores ki"
      },
      {
        "start": 15.59,
        "end": 19.68,
        "text": "Tata Steel ki sambandhinchina rendu businesses acquire cheyyali anukundi.",
        "main": true,
        "mainText": "Tata Steel rendu businesses acquire cheyyali"
      }
    ]
  },
  {
    "start": 19.68,
    "end": 27.06,
    "chapter": "SAME TIME",
    "headline": "26.38%\nSTAKE",
    "accent": "#4CC9F0",
    "card": {
      "type": "stake",
      "title": "Stake acquisition",
      "status": "PLANNED",
      "bigValue": 26.38,
      "bigSuffix": "%",
      "bigDecimals": 2,
      "bigLabel": "APL Apollo stake",
      "rows": [
        [
          "From",
          "APL Apollo promoters"
        ],
        [
          "To",
          "Tata Steel"
        ]
      ]
    },
    "cues": [
      {
        "start": 19.68,
        "end": 23.38,
        "text": "Ade time lo Tata Steel, APL Apollo promoters daggara unna"
      },
      {
        "start": 23.38,
        "end": 27.06,
        "text": "26.38% stake ni acquire cheyyali anukundi.",
        "main": true
      }
    ]
  },
  {
    "start": 27.06,
    "end": 33.28,
    "chapter": "ANTE…",
    "headline": "BUSINESSES\nFOR SHARES",
    "accent": "#B388FF",
    "card": {
      "type": "swap",
      "title": "Swap structure",
      "status": "TWO-WAY",
      "rows": [
        [
          "APL Apollo",
          "→ Tata businesses"
        ],
        [
          "Tata Steel",
          "→ APL Apollo shares"
        ]
      ]
    },
    "cues": [
      {
        "start": 27.06,
        "end": 27.75,
        "text": "Ante"
      },
      {
        "start": 27.75,
        "end": 30.23,
        "text": "APL Apollo Tata businesses ni konali…",
        "main": true
      },
      {
        "start": 30.23,
        "end": 33.28,
        "text": "Tata Steel APL Apollo shares ni konali!",
        "main": true
      }
    ]
  },
  {
    "start": 33.28,
    "end": 36.17,
    "chapter": "TWIST",
    "headline": "MAIN\nPROBLEM",
    "accent": "#FF5A5A",
    "card": {
      "type": "warning",
      "title": "Warning",
      "status": "TWIST",
      "bigText": "!",
      "bigLabel": "Main problem starts here",
      "rows": [
        [
          "Deal",
          "Looks simple"
        ],
        [
          "Reality",
          "Problem start",
          "bad"
        ]
      ]
    },
    "cues": [
      {
        "start": 33.28,
        "end": 36.17,
        "text": "Kaani ikkade main problem start ayyindi.",
        "main": true
      }
    ]
  },
  {
    "start": 36.17,
    "end": 46.48,
    "chapter": "PROBLEM 1",
    "headline": "HUGE\nDEBT",
    "accent": "#FF5A5A",
    "card": {
      "type": "rows",
      "title": "Debt impact",
      "status": "RISK",
      "rows": [
        [
          "Debt raise",
          "HUGE",
          "bad"
        ],
        [
          "Repay cheyyadaniki",
          "New shares"
        ],
        [
          "Existing shareholders",
          "Ownership dilute",
          "bad"
        ]
      ]
    },
    "cues": [
      {
        "start": 36.17,
        "end": 40.57,
        "text": "Ee acquisition kosam APL Apollo huge debt raise cheyyalsi vachindi.",
        "main": true,
        "mainText": "Huge debt raise cheyyalsi vachindi"
      },
      {
        "start": 40.57,
        "end": 43.6,
        "text": "Debt repay cheyyadaniki new shares issue chesthe"
      },
      {
        "start": 43.6,
        "end": 46.48,
        "text": "existing shareholders ownership dilute avuthundi.",
        "main": true,
        "mainText": "New shares = ownership dilution"
      }
    ]
  },
  {
    "start": 46.48,
    "end": 50.92,
    "chapter": "PROBLEM 2",
    "headline": "EXPENSIVE\nVALUATION?",
    "accent": "#FF9F1C",
    "card": {
      "type": "gauge",
      "title": "Valuation check",
      "status": "INVESTOR VIEW",
      "bigText": "₹?",
      "bigLabel": "Valuation expensive ga anipinchindi",
      "rows": [
        [
          "Acquisition valuation",
          "EXPENSIVE?",
          "warn"
        ]
      ]
    },
    "cues": [
      {
        "start": 46.48,
        "end": 50.92,
        "text": "Inka acquisition valuation kuda investors ki expensive ga anipinchindi.",
        "main": true,
        "mainText": "Valuation investors ki expensive ga anipinchindi"
      }
    ]
  },
  {
    "start": 50.92,
    "end": 58.73,
    "chapter": "INVESTORS",
    "headline": "MULTIPLE\nCONCERNS",
    "accent": "#FF9F1C",
    "card": {
      "type": "checklist",
      "title": "Investor concerns",
      "status": "4 CONCERNS",
      "items": [
        "Promoters exit",
        "High debt",
        "Equity dilution",
        "Corporate governance"
      ]
    },
    "cues": [
      {
        "start": 50.92,
        "end": 52.18,
        "text": "Promoters exit,",
        "main": true
      },
      {
        "start": 52.18,
        "end": 53.05,
        "text": "high debt,",
        "main": true
      },
      {
        "start": 53.05,
        "end": 54.4,
        "text": "equity dilution,",
        "main": true
      },
      {
        "start": 54.4,
        "end": 55.77,
        "text": "corporate governance…",
        "main": true
      },
      {
        "start": 55.77,
        "end": 58.73,
        "text": "ila investors ki multiple concerns vachayi.",
        "main": true
      }
    ]
  },
  {
    "start": 58.73,
    "end": 68.66,
    "chapter": "MARKET REACTION",
    "headline": "STOCK\nFALL",
    "accent": "#FF5A5A",
    "card": {
      "type": "chart",
      "title": "Market reaction",
      "status": "NEGATIVE",
      "bars": [
        [
          "APL Apollo",
          -21,
          "≈ -21%"
        ],
        [
          "Tata Steel",
          -8.5,
          "≈ -8.5%"
        ]
      ]
    },
    "cues": [
      {
        "start": 58.73,
        "end": 61.1,
        "text": "Market reaction kuda negative ga undi.",
        "main": true
      },
      {
        "start": 61.1,
        "end": 64.87,
        "text": "APL Apollo stock approximately 21% fall ayyindi.",
        "main": true
      },
      {
        "start": 64.87,
        "end": 68.66,
        "text": "Tata Steel stock kuda around 8.5% decline ayyindi.",
        "main": true
      }
    ]
  },
  {
    "start": 68.66,
    "end": 74.71,
    "chapter": "REVIEW",
    "headline": "SEBI\nREVIEW",
    "accent": "#4CC9F0",
    "card": {
      "type": "search",
      "title": "Deal review",
      "status": "UNDER REVIEW",
      "searchText": "SEBI explanation",
      "rows": [
        [
          "Proxy advisors",
          "Concerns raised",
          "warn"
        ],
        [
          "SEBI",
          "Explanation adigindi",
          "warn"
        ],
        [
          "Deal status",
          "Review loki vellindi",
          "bad"
        ]
      ]
    },
    "cues": [
      {
        "start": 68.66,
        "end": 71.7,
        "text": "Finally, proxy advisors concerns raise cheyyadam,"
      },
      {
        "start": 71.7,
        "end": 74.71,
        "text": "SEBI explanation adagadam tho deal review loki vellindi.",
        "main": true,
        "mainText": "SEBI explanation adagadam tho deal review loki vellindi"
      }
    ]
  },
  {
    "start": 74.71,
    "end": 77.75,
    "chapter": "DECEMBER 1",
    "headline": "REVISED\nDEAL",
    "accent": "#2EE6A8",
    "card": {
      "type": "calendar",
      "title": "Revised announcement",
      "status": "DECEMBER 1",
      "bigText": "DEC 1",
      "bigLabel": "Revised deal announce ayyindi",
      "rows": [
        [
          "Old plan",
          "Revised"
        ],
        [
          "New deal",
          "Announced",
          "good"
        ]
      ]
    },
    "cues": [
      {
        "start": 74.71,
        "end": 77.75,
        "text": "December 1 na revised deal announce ayyindi.",
        "main": true
      }
    ]
  },
  {
    "start": 77.75,
    "end": 86.54,
    "chapter": "REVISED PLAN",
    "headline": "ACQUISITION\nCANCELLED",
    "accent": "#2EE6A8",
    "card": {
      "type": "cancelled",
      "title": "APL Apollo acquisition",
      "status": "CANCELLED",
      "bigValue": 28000,
      "bigPrefix": "₹",
      "bigSuffix": " cr",
      "bigLabel": "Tata businesses acquisition",
      "stamp": "CANCELLED",
      "rows": [
        [
          "Huge debt risk",
          "Removed",
          "good"
        ],
        [
          "Dilution risk",
          "Removed",
          "good"
        ]
      ]
    },
    "cues": [
      {
        "start": 77.75,
        "end": 81.79,
        "text": "Ippudu APL Apollo Tata businesses ni acquire cheyyadam cancel ayyindi.",
        "main": true,
        "mainText": "APL Apollo acquisition cancel ayyindi"
      },
      {
        "start": 81.79,
        "end": 86.54,
        "text": "So, company meeda padaboye huge debt and dilution risk remove ayyayi.",
        "main": true,
        "mainText": "Huge debt + dilution risk remove ayyayi"
      }
    ]
  },
  {
    "start": 86.54,
    "end": 92.72,
    "chapter": "BUT…",
    "headline": "STAKE\nCONTINUES",
    "accent": "#4CC9F0",
    "card": {
      "type": "toggle",
      "title": "Tata Steel stake",
      "status": "CONTINUES",
      "rows": [
        [
          "Structure",
          "Revised structure"
        ]
      ]
    },
    "cues": [
      {
        "start": 86.54,
        "end": 90.79,
        "text": "Tata Steel matram APL Apollo lo stake acquire cheyyadam continue chestundi,",
        "main": true,
        "mainText": "Tata Steel stake acquire cheyyadam continue chestundi"
      },
      {
        "start": 90.79,
        "end": 92.72,
        "text": "but revised structure tho.",
        "main": true
      }
    ]
  },
  {
    "start": 92.72,
    "end": 95.42,
    "chapter": "LESSONS",
    "headline": "3 LESSONS",
    "accent": "#FFD60A",
    "card": {
      "type": "checklist",
      "title": "Ee deal lessons",
      "status": "3 POINTS",
      "items": [
        "Lesson 1",
        "Lesson 2",
        "Lesson 3"
      ]
    },
    "cues": [
      {
        "start": 92.72,
        "end": 95.42,
        "text": "Ee deal manaki three lessons chepthundi:",
        "main": true
      }
    ]
  },
  {
    "start": 95.42,
    "end": 102.99,
    "chapter": "REMEMBER",
    "headline": "GROWTH. DEBT.\nSHAREHOLDERS.",
    "accent": "#2EE6A8",
    "card": {
      "type": "checklist",
      "title": "Three lessons",
      "status": "REMEMBER",
      "items": [
        "Growth kosam any price vaddu",
        "Debt sustainable ga undali",
        "Minority shareholders ni protect cheyyali"
      ]
    },
    "cues": [
      {
        "start": 95.42,
        "end": 98.16,
        "text": "Growth kosam any price pay cheyyakudadhu.",
        "main": true
      },
      {
        "start": 98.16,
        "end": 100.09,
        "text": "Debt sustainable ga undali.",
        "main": true
      },
      {
        "start": 100.09,
        "end": 102.99,
        "text": "Minority shareholders interests protect cheyyali.",
        "main": true
      }
    ]
  },
  {
    "start": 102.99,
    "end": 108.27,
    "chapter": "FINAL POINT",
    "headline": "STRUCTURE\nMATTERS!",
    "accent": "#FFD60A",
    "card": {
      "type": "final",
      "title": "Corporate finance",
      "status": "FINAL POINT",
      "rows": [
        [
          "Deal announcement",
          "Important kaadu"
        ],
        [
          "Deal structure",
          "Chala important",
          "good"
        ]
      ]
    },
    "cues": [
      {
        "start": 102.99,
        "end": 105.9,
        "text": "Corporate finance lo deal announce cheyyadam important kaadu…",
        "main": true
      },
      {
        "start": 105.9,
        "end": 108.27,
        "text": "deal structure ela undi anedi chala important!",
        "main": true
      }
    ]
  }
];
