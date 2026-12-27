import React from 'react';
import {
  AbsoluteFill,
  Audio,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {FPS, SCENES} from './scenes';
import audioFile from '../source/audio/APL - TATA.wav';

// Reel Finance 01 — numbered-slide UI-card style.
// Each slide: "01 - CHAPTER" label, one big headline, a clean
// code-built UI card whose values animate with the voice, and
// word-by-word captions above the Instagram bottom safe zone.
// No photos. Same audio, scene timings and caption cues as before.

const FONT =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const INK = '#101828';
const MUTED = '#667085';
const TONES = {good: '#067647', bad: '#D92D20', warn: '#B54708'};

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const reveal = (progress, at, span = 0.12) => clamp01((progress - at) / span);
const formatNumber = (value, decimals = 0) =>
  value.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

const Row = ({label, value, tone, progress, at}) => {
  const p = reveal(progress, at);
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 24,
        padding: '17px 4px',
        borderTop: '2px solid #EAECF0',
        opacity: p,
        transform: `translateY(${(1 - p) * 26}px)`,
      }}
    >
      <div style={{fontSize: 36, color: MUTED, fontWeight: 600}}>{label}</div>
      <div
        style={{
          fontSize: 40,
          fontWeight: 800,
          color: tone ? TONES[tone] : INK,
          textAlign: 'right',
          whiteSpace: 'nowrap',
        }}
      >
        {value}
      </div>
    </div>
  );
};

const Rows = ({rows, progress, startAt = 0.18}) =>
  rows.map(([label, value, tone], i) => (
    <Row
      key={label}
      label={label}
      value={value}
      tone={tone}
      progress={progress}
      at={startAt + (i * 0.5) / Math.max(rows.length, 1)}
    />
  ));

const BigValue = ({card, progress, accent}) => {
  const p = reveal(progress, 0.05, 0.4);
  let text = card.bigText;
  if (card.bigValue !== undefined) {
    const eased = 1 - Math.pow(1 - p, 3);
    text = `${card.bigPrefix || ''}${formatNumber(
      card.bigValue * eased,
      card.bigDecimals || 0
    )}${card.bigSuffix || ''}`;
  }
  if (!text) return null;
  return (
    <div style={{textAlign: 'center', padding: '10px 0 6px'}}>
      <div
        style={{
          fontSize: text.length > 9 ? 104 : 138,
          fontWeight: 900,
          letterSpacing: -2,
          color: INK,
          lineHeight: 1.05,
          opacity: reveal(progress, 0.02, 0.1),
          transform: `scale(${0.92 + 0.08 * reveal(progress, 0.02, 0.15)})`,
        }}
      >
        {text}
      </div>
      {card.bigLabel ? (
        <div style={{fontSize: 36, color: MUTED, fontWeight: 600, marginTop: 8}}>
          {card.bigLabel}
        </div>
      ) : null}
      <div
        style={{
          height: 10,
          borderRadius: 5,
          background: accent,
          width: `${Math.round(p * 100)}%`,
          margin: '22px auto 4px',
          maxWidth: 520,
        }}
      />
    </div>
  );
};

const StakeBar = ({progress, accent}) => {
  const p = reveal(progress, 0.1, 0.45);
  return (
    <div style={{padding: '18px 4px 8px'}}>
      <div
        style={{
          height: 54,
          borderRadius: 27,
          background: '#EAECF0',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${26.38 * (1 - Math.pow(1 - p, 3))}%`,
            background: accent,
            borderRadius: 27,
          }}
        />
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 30,
          color: MUTED,
          fontWeight: 700,
          marginTop: 12,
        }}
      >
        <span>0%</span>
        <span>100% shares</span>
      </div>
    </div>
  );
};

const Checklist = ({items, progress, accent}) =>
  items.map((item, i) => {
    const p = reveal(progress, 0.12 + (i * 0.6) / items.length);
    return (
      <div
        key={item}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 22,
          padding: '19px 4px',
          borderTop: i === 0 ? 'none' : '2px solid #EAECF0',
          opacity: p,
          transform: `translateX(${(1 - p) * 40}px)`,
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 16,
            background: accent,
            color: '#101828',
            fontSize: 32,
            fontWeight: 900,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {i + 1}
        </div>
        <div style={{fontSize: 42, fontWeight: 750, color: INK, lineHeight: 1.2}}>
          {item}
        </div>
      </div>
    );
  });

const Chart = ({bars, progress}) => (
  <div style={{paddingTop: 8}}>
    {bars.map(([label, value, display], i) => {
      const p = reveal(progress, 0.15 + i * 0.3, 0.3);
      const eased = 1 - Math.pow(1 - p, 3);
      return (
        <div key={label} style={{padding: '22px 4px'}}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
            }}
          >
            <div style={{fontSize: 40, fontWeight: 750, color: INK}}>{label}</div>
            <div style={{fontSize: 64, fontWeight: 900, color: TONES.bad}}>
              {display.replace(/[\d.]+/, (m) =>
                formatNumber(parseFloat(m) * eased, m.includes('.') ? 1 : 0)
              )}
            </div>
          </div>
          <div
            style={{
              height: 44,
              borderRadius: 12,
              background: '#FEE4E2',
              marginTop: 14,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${Math.abs(value) * 4 * eased}%`,
                background: '#F04438',
                borderRadius: 12,
              }}
            />
          </div>
        </div>
      );
    })}
    <div
      style={{
        fontSize: 34,
        color: MUTED,
        fontWeight: 600,
        textAlign: 'center',
        paddingTop: 10,
      }}
    >
      Market reaction negative ga undi
    </div>
  </div>
);

const SearchBar = ({text, progress}) => {
  const p = reveal(progress, 0.08, 0.35);
  const shown = text.slice(0, Math.ceil(text.length * p));
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 18,
        background: '#F2F4F7',
        border: '2px solid #D0D5DD',
        borderRadius: 999,
        padding: '24px 34px',
        marginBottom: 14,
      }}
    >
      <div style={{fontSize: 40, color: MUTED}}>⌕</div>
      <div style={{fontSize: 42, fontWeight: 700, color: INK}}>
        {shown}
        <span style={{color: MUTED}}>|</span>
      </div>
    </div>
  );
};

const Toggle = ({progress}) => {
  const p = reveal(progress, 0.15, 0.25);
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 4px 4px',
      }}
    >
      <div style={{fontSize: 38, fontWeight: 700, color: INK}}>
        Stake acquisition
      </div>
      <div
        style={{
          width: 150,
          height: 80,
          borderRadius: 40,
          background: p > 0.5 ? '#12B76A' : '#D0D5DD',
          position: 'relative',
        }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 32,
            background: '#FFFFFF',
            position: 'absolute',
            top: 8,
            left: 8 + 70 * p,
            boxShadow: '0 4px 14px rgba(16,24,40,0.25)',
          }}
        />
      </div>
    </div>
  );
};

const Stamp = ({text, progress}) => {
  const p = reveal(progress, 0.45, 0.12);
  if (p <= 0) return null;
  return (
    <div
      style={{
        position: 'absolute',
        top: 175,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        transform: `rotate(-9deg) scale(${1.6 - 0.6 * p})`,
        opacity: p,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          border: '8px solid #D92D20',
          color: '#D92D20',
          borderRadius: 18,
          padding: '10px 42px',
          fontSize: 64,
          fontWeight: 900,
          letterSpacing: 4,
          background: 'rgba(255,255,255,0.55)',
        }}
      >
        {text}
      </div>
    </div>
  );
};

const CtaRow = ({progress}) => {
  const p = reveal(progress, 0.55, 0.2);
  return (
    <div
      style={{
        display: 'flex',
        gap: 16,
        marginTop: 26,
        opacity: p,
        transform: `translateY(${(1 - p) * 30}px)`,
      }}
    >
      {['Comment', 'Share', 'Follow'].map((label) => (
        <div
          key={label}
          style={{
            flex: 1,
            textAlign: 'center',
            background: INK,
            color: '#FFFFFF',
            borderRadius: 999,
            padding: '20px 0',
            fontSize: 36,
            fontWeight: 800,
          }}
        >
          {label}
        </div>
      ))}
    </div>
  );
};

const Card = ({scene, progress}) => {
  const {card, accent} = scene;
  return (
    <div
      style={{
        position: 'relative',
        background: '#FFFFFF',
        borderRadius: 40,
        padding: '34px 44px 36px',
        boxShadow: '0 36px 90px rgba(0,0,0,0.45)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 18,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div
            style={{width: 20, height: 20, borderRadius: 10, background: accent}}
          />
          <div style={{fontSize: 38, fontWeight: 800, color: INK}}>
            {card.title}
          </div>
        </div>
        <div
          style={{
            fontSize: 27,
            fontWeight: 900,
            letterSpacing: 1.5,
            color: INK,
            background: accent,
            borderRadius: 999,
            padding: '10px 22px',
            whiteSpace: 'nowrap',
          }}
        >
          {card.status}
        </div>
      </div>

      {card.type === 'search' ? (
        <SearchBar text={card.searchText} progress={progress} />
      ) : null}
      <BigValue card={card} progress={progress} accent={accent} />
      {card.type === 'stake' ? (
        <StakeBar progress={progress} accent={accent} />
      ) : null}
      {card.type === 'toggle' ? <Toggle progress={progress} /> : null}
      {card.type === 'checklist' ? (
        <Checklist items={card.items} progress={progress} accent={accent} />
      ) : null}
      {card.type === 'chart' ? (
        <Chart bars={card.bars} progress={progress} />
      ) : null}
      {card.rows ? (
        <Rows
          rows={card.rows}
          progress={progress}
          startAt={card.bigValue !== undefined || card.bigText ? 0.35 : 0.15}
        />
      ) : null}
      {card.type === 'final' ? <CtaRow progress={progress} /> : null}
      {card.stamp ? <Stamp text={card.stamp} progress={progress} /> : null}
    </div>
  );
};

const HIGHLIGHT =
  /^(₹?[\d,]+(?:\.\d+)?%?|crores|stake|debt|dilution|SEBI|December|structure|confusion!|cancel|continue|lessons:?)$/i;

const Captions = ({scene, time, mainOnly}) => {
  const cue = scene.cues.find(
    (c) => time >= c.start && time < c.end && (!mainOnly || c.main)
  );
  if (!cue) return null;
  const text = mainOnly && cue.mainText ? cue.mainText : cue.text;
  const words = text.split(' ');
  const cueProgress = clamp01((time - cue.start) / (cue.end - cue.start));
  const active = Math.min(
    words.length - 1,
    Math.floor(cueProgress * words.length)
  );
  return (
    <div
      style={{
        position: 'absolute',
        left: 70,
        right: 130,
        bottom: 300,
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          background: 'rgba(5,8,16,0.78)',
          borderRadius: 28,
          padding: '26px 36px',
          textAlign: 'center',
          fontSize: 52,
          fontWeight: 800,
          lineHeight: 1.28,
          color: '#FFFFFF',
        }}
      >
        {words.map((word, i) => {
          const isActive = i === active;
          const isKey = HIGHLIGHT.test(word.replace(/[.,…]/g, ''));
          return (
            <span
              key={i}
              style={{
                color: isActive || isKey ? '#FFD60A' : '#FFFFFF',
                opacity: i <= active ? 1 : 0.45,
                background: isActive ? 'rgba(255,214,10,0.18)' : 'transparent',
                borderRadius: 10,
                padding: '0 6px',
              }}
            >
              {word}{' '}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const Slide = ({scene, index, mainOnly}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const time = frame / fps;
  const sceneFrames = Math.max(1, (scene.end - scene.start) * fps);
  const local = frame - scene.start * fps;
  const progress = clamp01(local / sceneFrames);
  const enter = spring({
    frame: local,
    fps,
    config: {damping: 16, stiffness: 160, mass: 0.7},
  });
  const headlineLines = scene.headline.split('\n');
  const longest = Math.max(...headlineLines.map((l) => l.length));
  const headlineSize = longest > 15 ? 76 : longest > 12 ? 88 : 106;

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT,
        background:
          'radial-gradient(1100px 700px at 85% -5%, rgba(76,201,240,0.20), transparent 60%), radial-gradient(900px 700px at -10% 105%, rgba(255,214,10,0.14), transparent 60%), linear-gradient(165deg, #0D1424 0%, #070B14 100%)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 252,
          left: 80,
          right: 80,
          display: 'flex',
          gap: 8,
        }}
      >
        {SCENES.map((s, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: 8,
              borderRadius: 4,
              background:
                i < index
                  ? scene.accent
                  : i === index
                    ? `linear-gradient(90deg, ${scene.accent} ${progress * 100}%, rgba(255,255,255,0.22) ${progress * 100}%)`
                    : 'rgba(255,255,255,0.22)',
            }}
          />
        ))}
      </div>

      <div
        style={{
          position: 'absolute',
          top: 292,
          left: 80,
          right: 80,
          opacity: enter,
          transform: `translateY(${(1 - enter) * 44}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            fontSize: 34,
            fontWeight: 900,
            letterSpacing: 3,
            color: '#101828',
            background: scene.accent,
            borderRadius: 999,
            padding: '12px 28px',
          }}
        >
          {String(index + 1).padStart(2, '0')} - {scene.chapter}
        </div>
        <div
          style={{
            marginTop: 30,
            fontSize: headlineSize,
            fontWeight: 900,
            lineHeight: 1.04,
            letterSpacing: -1,
            color: '#FFFFFF',
            whiteSpace: 'pre-line',
          }}
        >
          {scene.headline}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: headlineLines.length > 2 ? 730 : 665,
          left: 80,
          right: 80,
          opacity: enter,
          transform: `translateY(${(1 - enter) * 70 + Math.sin(local / 22) * 4}px)`,
        }}
      >
        <Card scene={scene} progress={progress} />
      </div>

      <Captions scene={scene} time={time} mainOnly={mainOnly} />
    </AbsoluteFill>
  );
};

const ReelFinance01 = ({mainOnly}) => {
  const frame = useCurrentFrame();
  const time = frame / FPS;
  const found = SCENES.findIndex((s) => time >= s.start && time < s.end);
  const index = found === -1 ? SCENES.length - 1 : found;
  return (
    <AbsoluteFill style={{backgroundColor: '#070B14'}}>
      <Slide scene={SCENES[index]} index={index} mainOnly={mainOnly} />
      <Audio src={audioFile} />
    </AbsoluteFill>
  );
};

export const ReelFinance01FullCaptions = () => (
  <ReelFinance01 mainOnly={false} />
);
export const ReelFinance01MainCaptions = () => <ReelFinance01 mainOnly />;
