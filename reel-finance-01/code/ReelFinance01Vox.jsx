import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {FPS} from './scenes';
import {VOX_SCENES} from './voxScenes';
import audioFile from '../source/audio/APL - TATA.wav';

// Reel Finance 01 — Vox-style explainer version.
// Off-white paper background, bold black typography, yellow highlighter
// sweeps over key words/numbers, evidence photos in white frames with
// hand-drawn style circles/arrows/labels, document blocks with the key
// line highlighted, self-drawing charts, cut-out collage pops.
// Same voiceover, scene timings and caption cues as the other versions.
// Photos are local files in public/reel-finance-01/photos/, fetched once
// by `node reel-finance-01/code/download-photos.mjs` (see voxScenes.js
// for the source URLs) — rendering itself then works offline.

const FONT =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const PAPER = '#F7F3EA';
const INK = '#111111';
const YELLOW = '#FFE600';
const RED = '#D92D20';
const GREEN = '#067647';
const GREY = '#5B5648';

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const reveal = (progress, at, span = 0.14) => clamp01((progress - at) / span);
const easeOut = (p) => 1 - Math.pow(1 - p, 3);
const formatNumber = (value, decimals = 0) =>
  value.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

// Yellow marker sweep behind a piece of text.
const Highlight = ({children, progress, at = 0.08, style}) => {
  const p = easeOut(reveal(progress, at, 0.22));
  return (
    <span style={{position: 'relative', display: 'inline-block', ...style}}>
      <span
        style={{
          position: 'absolute',
          left: -8,
          right: -8,
          top: '12%',
          bottom: '4%',
          background: YELLOW,
          transform: `scaleX(${p})`,
          transformOrigin: 'left center',
          zIndex: 0,
        }}
      />
      <span style={{position: 'relative', zIndex: 1}}>{children}</span>
    </span>
  );
};

const Headline = ({scene, progress}) => {
  const {headline, vox} = scene;
  const lines = headline.split('\n');
  return (
    <div
      style={{
        fontSize: 98,
        lineHeight: 1.04,
        fontWeight: 900,
        letterSpacing: -1,
        color: INK,
        textTransform: 'uppercase',
      }}
    >
      {lines.map((line, i) => {
        const hl = vox.highlight;
        const idx = hl ? line.indexOf(hl) : -1;
        if (idx === -1) return <div key={i}>{line}</div>;
        return (
          <div key={i}>
            {line.slice(0, idx)}
            <Highlight progress={progress} at={0.1 + i * 0.08}>
              {hl}
            </Highlight>
            {line.slice(idx + hl.length)}
          </div>
        );
      })}
    </div>
  );
};

// Hand-drawn style annotation: ellipse + arrow + label chip over a photo.
const Annotation = ({label, progress, at = 0.35}) => {
  const p = reveal(progress, at, 0.25);
  if (!label || p <= 0) return null;
  const dash = 1400;
  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      <svg width="100%" height="100%" viewBox="0 0 880 620" style={{position: 'absolute', inset: 0}}>
        <ellipse
          cx="440"
          cy="290"
          rx="300"
          ry="190"
          fill="none"
          stroke={RED}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={dash}
          strokeDashoffset={dash * (1 - easeOut(p))}
          transform="rotate(-3 440 290)"
        />
        <path
          d="M 640 450 Q 730 520 790 545"
          fill="none"
          stroke={RED}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray="260"
          strokeDashoffset={260 * (1 - easeOut(reveal(progress, at + 0.12, 0.2)))}
        />
        <path
          d="M 762 520 L 792 548 L 752 552"
          fill="none"
          stroke={RED}
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={reveal(progress, at + 0.26, 0.08)}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          right: 18,
          bottom: 64,
          background: INK,
          color: '#fff',
          fontSize: 34,
          fontWeight: 800,
          padding: '10px 22px',
          transform: `rotate(-2deg) scale(${0.7 + 0.3 * easeOut(p)})`,
          opacity: p,
        }}
      >
        {label}
      </div>
    </div>
  );
};

// Evidence photo in a white frame, slight rotation, drop shadow.
const PhotoCard = ({scene, progress, height = 620, annotateAt = 0.35, rotate = -1.4}) => {
  const {vox} = scene;
  const pop = easeOut(reveal(progress, 0.02, 0.18));
  return (
    <div>
      <div
        style={{
          background: '#fff',
          padding: 18,
          border: `3px solid ${INK}`,
          boxShadow: '16px 16px 0 rgba(17,17,17,0.9)',
          transform: `rotate(${rotate}deg) translateY(${(1 - pop) * 60}px)`,
          opacity: pop,
        }}
      >
        <div style={{position: 'relative', height, overflow: 'hidden', background: '#ddd'}}>
          <Img
            src={staticFile(`reel-finance-01/photos/${vox.photo}`)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${1.06 - 0.06 * easeOut(progress)})`,
            }}
          />
          <Annotation label={vox.annotate} progress={progress} at={annotateAt} />
        </div>
      </div>
      {vox.credit ? (
        <div style={{fontSize: 26, color: GREY, marginTop: 22, fontWeight: 600}}>
          {vox.credit}
        </div>
      ) : null}
      {vox.note ? (
        <div
          style={{
            marginTop: 30,
            fontSize: 46,
            fontWeight: 800,
            color: INK,
            opacity: reveal(progress, 0.45),
            transform: `translateY(${(1 - reveal(progress, 0.45)) * 24}px)`,
          }}
        >
          <Highlight progress={progress} at={0.5}>
            {vox.note}
          </Highlight>
        </div>
      ) : null}
    </div>
  );
};

const PaperCard = ({children, progress, rotate = 0.6, style}) => {
  const pop = easeOut(reveal(progress, 0.04, 0.18));
  return (
    <div
      style={{
        background: '#fff',
        border: `3px solid ${INK}`,
        boxShadow: '16px 16px 0 rgba(17,17,17,0.9)',
        padding: '44px 48px',
        transform: `rotate(${rotate}deg) translateY(${(1 - pop) * 60}px)`,
        opacity: pop,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const CardTitle = ({children}) => (
  <div
    style={{
      fontSize: 34,
      fontWeight: 800,
      letterSpacing: 3,
      textTransform: 'uppercase',
      color: GREY,
      marginBottom: 28,
    }}
  >
    {children}
  </div>
);

const BigNumber = ({scene, progress}) => {
  const {card, vox} = scene;
  const p = easeOut(reveal(progress, 0.08, 0.45));
  const value = (card.bigValue || 0) * p;
  return (
    <div>
      <PaperCard progress={progress} rotate={-0.6}>
        <CardTitle>{card.title}</CardTitle>
        <div style={{fontSize: 150, fontWeight: 900, color: INK, lineHeight: 1}}>
          <Highlight progress={progress} at={0.45}>
            {`${card.bigPrefix || ''}${formatNumber(value, card.bigDecimals || 0)}${card.bigSuffix || ''}`}
          </Highlight>
        </div>
        <div style={{fontSize: 44, fontWeight: 700, color: INK, marginTop: 26}}>
          {card.bigLabel}
        </div>
        {(card.rows || []).map(([label, val], i) => (
          <div
            key={label}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              borderTop: '3px solid #E8E2D2',
              padding: '20px 2px',
              fontSize: 40,
              opacity: reveal(progress, 0.5 + i * 0.12),
            }}
          >
            <span style={{color: GREY, fontWeight: 600}}>{label}</span>
            <span style={{fontWeight: 900, color: INK}}>{val}</span>
          </div>
        ))}
      </PaperCard>
      <div style={{marginTop: 44}}>
        <PhotoCard scene={scene} progress={progress} height={150} annotateAt={0.55} rotate={1.2} />
      </div>
      <span style={{display: 'none'}}>{vox.annotate}</span>
    </div>
  );
};

const StakeBar = ({scene, progress}) => {
  const {card} = scene;
  const p = easeOut(reveal(progress, 0.1, 0.5));
  const pct = 26.38 * p;
  return (
    <div>
      <PaperCard progress={progress} rotate={0.5}>
        <CardTitle>{card.title}</CardTitle>
        <div style={{fontSize: 150, fontWeight: 900, color: INK, lineHeight: 1}}>
          <Highlight progress={progress} at={0.5}>
            {`${formatNumber(pct, 2)}%`}
          </Highlight>
        </div>
        <div style={{fontSize: 44, fontWeight: 700, marginTop: 24}}>{card.bigLabel}</div>
        <div
          style={{
            marginTop: 40,
            height: 64,
            border: `3px solid ${INK}`,
            display: 'flex',
            overflow: 'hidden',
            background: '#fff',
          }}
        >
          <div style={{width: `${pct}%`, background: YELLOW}} />
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              paddingLeft: 20,
              fontSize: 32,
              fontWeight: 800,
              color: GREY,
            }}
          >
            rest of APL Apollo
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 34,
            fontSize: 42,
            fontWeight: 900,
            opacity: reveal(progress, 0.55),
          }}
        >
          <span>APL Apollo promoters</span>
          <span style={{color: RED}}>——&gt;</span>
          <span>Tata Steel</span>
        </div>
      </PaperCard>
      <div style={{marginTop: 44}}>
        <PhotoCard scene={scene} progress={progress} height={225} annotateAt={0.6} rotate={-1.1} />
      </div>
    </div>
  );
};

const Swap = ({scene, progress}) => {
  const box = (name, gives, at, rotate) => {
    const p = easeOut(reveal(progress, at, 0.2));
    return (
      <div
        style={{
          background: '#fff',
          border: `3px solid ${INK}`,
          boxShadow: '12px 12px 0 rgba(17,17,17,0.9)',
          padding: '34px 40px',
          width: 760,
          transform: `rotate(${rotate}deg) translateX(${(1 - p) * (rotate < 0 ? -70 : 70)}px)`,
          opacity: p,
        }}
      >
        <div style={{fontSize: 58, fontWeight: 900, color: INK}}>{name}</div>
        <div style={{fontSize: 42, fontWeight: 700, marginTop: 12}}>
          buys <Highlight progress={progress} at={at + 0.18}>{gives}</Highlight>
        </div>
      </div>
    );
  };
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36}}>
      {box('APL Apollo', 'Tata businesses', 0.12, -1)}
      <div
        style={{
          fontSize: 84,
          fontWeight: 900,
          color: RED,
          lineHeight: 0.7,
          opacity: reveal(progress, 0.38),
          transform: `scale(${0.6 + 0.4 * easeOut(reveal(progress, 0.38, 0.2))})`,
        }}
      >
        ⇅
      </div>
      {box('Tata Steel', 'APL Apollo shares', 0.48, 1)}
      <div style={{fontSize: 40, fontWeight: 800, color: GREY, opacity: reveal(progress, 0.72)}}>
        a two-way swap structure
      </div>
    </div>
  );
};

const Warning = ({scene, progress}) => {
  const p = easeOut(reveal(progress, 0.15, 0.25));
  return (
    <div>
      <div style={{display: 'flex', alignItems: 'center', gap: 36, marginBottom: 44}}>
        <div
          style={{
            width: 170,
            height: 170,
            borderRadius: '50%',
            background: YELLOW,
            border: `5px solid ${INK}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 120,
            fontWeight: 900,
            transform: `scale(${0.5 + 0.5 * p}) rotate(${-8 + 8 * p}deg)`,
            opacity: p,
            flexShrink: 0,
          }}
        >
          !
        </div>
        <div style={{fontSize: 56, fontWeight: 900, lineHeight: 1.15, opacity: reveal(progress, 0.3)}}>
          The deal looks simple.
          <br />
          <Highlight progress={progress} at={0.45}>It is not.</Highlight>
        </div>
      </div>
      <PhotoCard scene={scene} progress={progress} height={520} annotateAt={0.45} />
    </div>
  );
};

const Doc = ({scene, progress}) => {
  const {vox} = scene;
  return (
    <div>
      <PaperCard progress={progress} rotate={-0.5}>
        <CardTitle>{vox.docTitle}</CardTitle>
        {vox.docLines.map(([before, key], i) => {
          const at = 0.18 + i * 0.24;
          return (
            <div
              key={key}
              style={{
                fontSize: 52,
                fontWeight: 700,
                lineHeight: 1.3,
                padding: '24px 2px',
                borderTop: i ? '3px solid #E8E2D2' : 'none',
                opacity: reveal(progress, at),
                transform: `translateY(${(1 - reveal(progress, at)) * 26}px)`,
              }}
            >
              {before}{' '}
              <Highlight progress={progress} at={at + 0.1}>
                {key}
              </Highlight>
            </div>
          );
        })}
      </PaperCard>
      <div style={{marginTop: 44}}>
        <PhotoCard scene={scene} progress={progress} height={235} annotateAt={0.6} rotate={1.1} />
      </div>
    </div>
  );
};

const Checklist = ({scene, progress}) => {
  const {card, vox} = scene;
  const items = card.items || [];
  return (
    <div>
      <PaperCard progress={progress} rotate={0.5}>
        <CardTitle>{vox.listTitle}</CardTitle>
        {items.map((item, i) => {
          const at = 0.14 + (i * 0.62) / Math.max(items.length, 1);
          const p = reveal(progress, at);
          return (
            <div
              key={item}
              style={{
                display: 'flex',
                gap: 26,
                alignItems: 'flex-start',
                padding: '22px 2px',
                borderTop: i ? '3px solid #E8E2D2' : 'none',
                opacity: p,
                transform: `translateX(${(1 - p) * 50}px)`,
              }}
            >
              <div
                style={{
                  fontSize: 48,
                  fontWeight: 900,
                  color: RED,
                  lineHeight: 1.1,
                  flexShrink: 0,
                }}
              >
                {i + 1}.
              </div>
              <div style={{fontSize: 52, fontWeight: 800, lineHeight: 1.2}}>
                <Highlight progress={progress} at={at + 0.08}>
                  {item}
                </Highlight>
              </div>
            </div>
          );
        })}
      </PaperCard>
      <div style={{marginTop: 40}}>
        <PhotoCard scene={scene} progress={progress} height={250} annotateAt={0.75} rotate={-1} />
      </div>
    </div>
  );
};

const Chart = ({scene, progress}) => {
  const {card, vox} = scene;
  // Two self-drawing falling lines: APL ≈ -21%, Tata ≈ -8.5%.
  const W = 820;
  const H = 520;
  const line = (drop, at) => {
    const p = easeOut(reveal(progress, at, 0.42));
    const pts = [
      [40, 70],
      [230, 70 + drop * 3.2],
      [420, 70 + drop * 6.4],
      [610, 70 + drop * 9.2],
      [780, 70 + drop * 12.4],
    ];
    const shown = pts.map(([x, y], i) => {
      const seg = clamp01(p * (pts.length - 1) - i + 1);
      return [x, y, seg];
    });
    const d = shown
      .filter(([, , s]) => s > 0)
      .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`)
      .join(' ');
    const last = shown.filter(([, , s]) => s > 0).pop() || pts[0];
    return {d, endX: last[0], endY: last[1], p};
  };
  const apl = line(21, 0.22);
  const tata = line(8.5, 0.52);
  return (
    <PaperCard progress={progress} rotate={-0.4}>
      <CardTitle>{vox.chartTitle}</CardTitle>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        {[0, 1, 2, 3].map((i) => (
          <line
            key={i}
            x1="40"
            x2="790"
            y1={70 + i * 130}
            y2={70 + i * 130}
            stroke="#E8E2D2"
            strokeWidth="3"
          />
        ))}
        <line x1="40" x2="40" y1="40" y2="470" stroke={INK} strokeWidth="4" />
        <line x1="40" x2="790" y1="470" y2="470" stroke={INK} strokeWidth="4" />
        <path d={apl.d} fill="none" stroke={RED} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <path d={tata.d} fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={apl.endX} cy={apl.endY} r="14" fill={RED} opacity={apl.p > 0.9 ? 1 : 0} />
        <circle cx={tata.endX} cy={tata.endY} r="14" fill={INK} opacity={tata.p > 0.9 ? 1 : 0} />
      </svg>
      {(card.bars || []).map(([label, , val], i) => (
        <div
          key={label}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '3px solid #E8E2D2',
            padding: '22px 2px',
            fontSize: 48,
            opacity: reveal(progress, 0.48 + i * 0.18),
          }}
        >
          <span style={{fontWeight: 800}}>
            <span style={{color: i === 0 ? RED : INK}}>—— </span>
            {label}
          </span>
          <Highlight progress={progress} at={0.55 + i * 0.18}>
            <span style={{fontWeight: 900, color: RED}}>{val}</span>
          </Highlight>
        </div>
      ))}
      <div style={{fontSize: 30, color: GREY, fontWeight: 600, marginTop: 16}}>
        Approximate fall after the announcement, per the script.
      </div>
    </PaperCard>
  );
};

const Calendar = ({scene, progress}) => {
  const p = easeOut(reveal(progress, 0.1, 0.25));
  return (
    <div>
      <div style={{display: 'flex', gap: 40, alignItems: 'stretch'}}>
        <div
          style={{
            background: '#fff',
            border: `3px solid ${INK}`,
            boxShadow: '14px 14px 0 rgba(17,17,17,0.9)',
            width: 400,
            textAlign: 'center',
            transform: `rotate(-2deg) scale(${0.7 + 0.3 * p})`,
            opacity: p,
            overflow: 'hidden',
          }}
        >
          <div style={{background: RED, color: '#fff', fontSize: 52, fontWeight: 900, padding: '18px 0', letterSpacing: 6}}>
            DEC
          </div>
          <div style={{fontSize: 230, fontWeight: 900, lineHeight: 1.15}}>1</div>
        </div>
        <div style={{flex: 1, fontSize: 54, fontWeight: 900, lineHeight: 1.25, alignSelf: 'center', opacity: reveal(progress, 0.35)}}>
          The deal is{' '}
          <Highlight progress={progress} at={0.45}>revised</Highlight>{' '}
          and announced again.
        </div>
      </div>
      <div style={{marginTop: 48}}>
        <PhotoCard scene={scene} progress={progress} height={460} annotateAt={0.5} rotate={1} />
      </div>
    </div>
  );
};

const Cancelled = ({scene, progress, frame, fps}) => {
  const {card} = scene;
  const stampAt = 0.42;
  const stampP = spring({
    frame: Math.max(0, frame - stampAt * 90),
    fps,
    config: {damping: 11, stiffness: 160, mass: 0.7},
  });
  return (
    <div>
      <PaperCard progress={progress} rotate={-0.5} style={{position: 'relative', overflow: 'visible'}}>
        <CardTitle>{card.title}</CardTitle>
        <div style={{fontSize: 128, fontWeight: 900, lineHeight: 1, position: 'relative', display: 'inline-block'}}>
          ₹28,000 cr
          <div
            style={{
              position: 'absolute',
              left: -14,
              right: -14,
              top: '52%',
              height: 14,
              background: RED,
              transform: `scaleX(${easeOut(reveal(progress, 0.3, 0.2))}) rotate(-3deg)`,
              transformOrigin: 'left center',
            }}
          />
        </div>
        <div style={{fontSize: 44, fontWeight: 700, marginTop: 22}}>{card.bigLabel}</div>
        {(card.rows || []).map(([label, val], i) => (
          <div
            key={label}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              borderTop: '3px solid #E8E2D2',
              padding: '20px 2px',
              fontSize: 44,
              opacity: reveal(progress, 0.56 + i * 0.12),
            }}
          >
            <span style={{color: GREY, fontWeight: 600}}>{label}</span>
            <span style={{fontWeight: 900, color: GREEN}}>✓ {val}</span>
          </div>
        ))}
        <div
          style={{
            position: 'absolute',
            right: 18,
            top: 64,
            border: `8px solid ${RED}`,
            color: RED,
            fontSize: 54,
            fontWeight: 900,
            letterSpacing: 3,
            padding: '8px 30px',
            transform: `rotate(-11deg) scale(${1.8 - 0.8 * stampP})`,
            opacity: reveal(progress, stampAt, 0.05),
            background: 'rgba(255,255,255,0.75)',
          }}
        >
          CANCELLED
        </div>
      </PaperCard>
      <div style={{marginTop: 44}}>
        <PhotoCard scene={scene} progress={progress} height={215} annotateAt={0.65} rotate={1.1} />
      </div>
    </div>
  );
};

const Final = ({scene, progress}) => {
  const row = (label, verdict, at, strong) => (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '26px 2px',
        borderTop: '3px solid #E8E2D2',
        fontSize: strong ? 58 : 48,
        opacity: reveal(progress, at),
        transform: `translateY(${(1 - reveal(progress, at)) * 26}px)`,
      }}
    >
      <span style={{fontWeight: strong ? 900 : 700, color: strong ? INK : GREY}}>{label}</span>
      {strong ? (
        <Highlight progress={progress} at={at + 0.12}>
          <span style={{fontWeight: 900}}>{verdict}</span>
        </Highlight>
      ) : (
        <span style={{fontWeight: 800, color: GREY, textDecoration: 'line-through'}}>{verdict}</span>
      )}
    </div>
  );
  return (
    <div>
      <PaperCard progress={progress} rotate={0.5}>
        <CardTitle>Corporate finance</CardTitle>
        {row('Deal announcement', 'not the point', 0.15, false)}
        {row('Deal structure', 'everything', 0.45, true)}
      </PaperCard>
      <div style={{marginTop: 44}}>
        <PhotoCard scene={scene} progress={progress} height={275} annotateAt={0.6} rotate={-1.1} />
      </div>
      <div
        style={{
          display: 'flex',
          gap: 22,
          marginTop: 40,
          opacity: reveal(progress, 0.7),
        }}
      >
        {['Comment', 'Share', 'Follow'].map((cta) => (
          <div
            key={cta}
            style={{
              flex: 1,
              textAlign: 'center',
              background: INK,
              color: '#fff',
              fontSize: 40,
              fontWeight: 900,
              padding: '20px 0',
            }}
          >
            {cta}
          </div>
        ))}
      </div>
    </div>
  );
};

const Evidence = ({scene, progress, frame, fps}) => {
  switch (scene.vox.layout) {
    case 'bignumber':
      return <BigNumber scene={scene} progress={progress} />;
    case 'stake':
      return <StakeBar scene={scene} progress={progress} />;
    case 'swap':
      return <Swap scene={scene} progress={progress} />;
    case 'warning':
      return <Warning scene={scene} progress={progress} />;
    case 'doc':
      return <Doc scene={scene} progress={progress} />;
    case 'checklist':
      return <Checklist scene={scene} progress={progress} />;
    case 'chart':
      return <Chart scene={scene} progress={progress} />;
    case 'calendar':
      return <Calendar scene={scene} progress={progress} />;
    case 'cancelled':
      return <Cancelled scene={scene} progress={progress} frame={frame} fps={fps} />;
    case 'final':
      return <Final scene={scene} progress={progress} />;
    default:
      return <PhotoCard scene={scene} progress={progress} height={640} />;
  }
};

const Captions = ({scene, time, mainOnly}) => {
  const cue = scene.cues.find(
    (c) => time >= c.start && time < c.end && (!mainOnly || c.main),
  );
  if (!cue) return null;
  const text = mainOnly && cue.mainText ? cue.mainText : cue.text;
  const words = text.split(/\s+/);
  const cueProgress = clamp01((time - cue.start) / (cue.end - cue.start));
  const spoken = Math.floor(cueProgress * words.length);
  return (
    <div
      style={{
        position: 'absolute',
        left: 64,
        right: 64,
        bottom: 300,
        textAlign: 'center',
        fontSize: 54,
        lineHeight: 1.35,
        fontWeight: 800,
        color: INK,
      }}
    >
      {words.map((word, i) => (
        <span
          key={i}
          style={{
            background: i === spoken ? YELLOW : 'rgba(255,255,255,0.85)',
            padding: '2px 8px',
            boxDecorationBreak: 'clone',
            WebkitBoxDecorationBreak: 'clone',
          }}
        >
          {word}{' '}
        </span>
      ))}
    </div>
  );
};

const ReelFinance01Vox = ({mainOnly}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const time = frame / fps;
  const scene =
    VOX_SCENES.find((s) => time >= s.start && time < s.end) ||
    VOX_SCENES[VOX_SCENES.length - 1];
  const sceneIndex = VOX_SCENES.indexOf(scene);
  const sceneFrame = Math.max(0, frame - Math.round(scene.start * fps));
  const progress = clamp01((time - scene.start) / (scene.end - scene.start));
  const enter = easeOut(reveal(progress, 0, 0.1));

  return (
    <AbsoluteFill style={{background: PAPER, fontFamily: FONT, color: INK}}>
      {/* subtle paper grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(17,17,17,0.045) 2px, transparent 2px), linear-gradient(90deg, rgba(17,17,17,0.045) 2px, transparent 2px)',
          backgroundSize: '72px 72px',
        }}
      />
      {/* minimal progress bar */}
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 12, background: 'rgba(17,17,17,0.12)'}}>
        <div
          style={{
            height: '100%',
            width: `${(frame / durationInFrames) * 100}%`,
            background: INK,
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          left: 64,
          right: 64,
          top: 150,
          opacity: enter,
          transform: `translateY(${(1 - enter) * 36}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 26,
          }}
        >
          <div style={{fontSize: 34, fontWeight: 900, letterSpacing: 4, textTransform: 'uppercase'}}>
            <Highlight progress={progress} at={0.02}>
              {scene.chapter}
            </Highlight>
          </div>
          <div style={{fontSize: 34, fontWeight: 800, color: GREY}}>
            {String(sceneIndex + 1).padStart(2, '0')} / {VOX_SCENES.length}
          </div>
        </div>
        <Headline scene={scene} progress={progress} />
      </div>

      <div style={{position: 'absolute', left: 64, right: 64, top: 500}}>
        <Evidence scene={scene} progress={progress} frame={sceneFrame} fps={fps} />
      </div>

      <Captions scene={scene} time={time} mainOnly={mainOnly} />
      <Audio src={audioFile} />
    </AbsoluteFill>
  );
};

export const ReelFinance01VoxFullCaptions = () => (
  <ReelFinance01Vox mainOnly={false} />
);
export const ReelFinance01VoxMainCaptions = () => (
  <ReelFinance01Vox mainOnly />
);

export {FPS};
