import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {SCENES} from './scenes';

// Vox style per Mukesh (2026-12-29): white background, bold black type,
// yellow + olive green used sparingly/professionally, not too much
// highlighting. At most ONE highlighted word per scene, main-word captions
// only (no moving per-word highlight), circle only where information needs
// it (sector image), images sometimes replaced by written information boxes.
const INK = '#161616';
const OLIVE = '#5c6636';
const OLIVE_LIGHT = '#eef0e2';
const YELLOW = '#f6d90b';
const GREY = '#6f6f6f';
const FONT = 'Arial, Helvetica, sans-serif';

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const reveal = (p, from, to) => clamp01((p - from) / (to - from));
const ease = (v) => 1 - Math.pow(1 - v, 3);

const Headline = ({scene, progress}) => {
  const lines = scene.headline.split('\n');
  return (
    <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 96, lineHeight: 1.04, letterSpacing: -1, color: INK, textTransform: 'uppercase'}}>
      {lines.map((line, i) => {
        const parts = scene.highlight && line.includes(scene.highlight)
          ? line.split(scene.highlight)
          : null;
        const sweep = ease(reveal(progress, 0.06 + i * 0.05, 0.3 + i * 0.05));
        return (
          <div key={i}>
            {parts ? (
              <>
                {parts[0]}
                <span style={{position: 'relative', display: 'inline-block', padding: '0 10px'}}>
                  <span style={{position: 'absolute', left: 0, top: '12%', bottom: '6%', width: `${sweep * 100}%`, background: YELLOW, zIndex: 0}} />
                  <span style={{position: 'relative', zIndex: 1}}>{scene.highlight}</span>
                </span>
                {parts[1]}
              </>
            ) : line}
          </div>
        );
      })}
    </div>
  );
};

const ImageCard = ({scene, progress}) => {
  const enter = ease(reveal(progress, 0.04, 0.22));
  return (
    <div style={{opacity: enter, transform: `translateY(${(1 - enter) * 36}px)`}}>
      <div style={{position: 'relative', border: `3px solid ${INK}`, background: '#fff', boxShadow: `14px 14px 0 ${OLIVE_LIGHT}`, padding: 14}}>
        <Img src={staticFile(`nifty-50/img/${scene.image}`)} style={{width: '100%', maxHeight: 760, objectFit: 'contain', display: 'block'}} />
        {scene.circle ? (
          <div style={{
            position: 'absolute', left: '3%', top: '10%', width: '42%', height: '78%',
            border: `7px solid ${OLIVE}`, borderRadius: '50%',
            opacity: ease(reveal(progress, 0.35, 0.55)),
            transform: `scale(${0.92 + 0.08 * ease(reveal(progress, 0.35, 0.55))})`,
          }} />
        ) : null}
      </div>
      {scene.note ? (
        <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, lineHeight: 1.3, color: INK, marginTop: 34, borderLeft: `10px solid ${OLIVE}`, paddingLeft: 22}}>
          {scene.note}
        </div>
      ) : null}
    </div>
  );
};

const TextBox = ({scene, progress}) => (
  <div>
    {scene.bullets.map((b, i) => {
      const enter = ease(reveal(progress, 0.1 + i * 0.16, 0.3 + i * 0.16));
      return (
        <div key={i} style={{
          opacity: enter, transform: `translateY(${(1 - enter) * 28}px)`,
          background: i === scene.bullets.length - 1 ? OLIVE_LIGHT : '#fff',
          border: `3px solid ${INK}`, boxShadow: `10px 10px 0 ${i === scene.bullets.length - 1 ? YELLOW : OLIVE_LIGHT}`,
          fontFamily: FONT, fontSize: 48, fontWeight: 700, lineHeight: 1.32, color: INK,
          padding: '34px 38px', marginBottom: 30,
        }}>{b}</div>
      );
    })}
  </div>
);

const Checklist = ({scene, progress}) => (
  <div style={{border: `3px solid ${INK}`, background: '#fff', boxShadow: `14px 14px 0 ${OLIVE_LIGHT}`, padding: '44px 46px'}}>
    {scene.bullets.map((b, i) => {
      const enter = ease(reveal(progress, 0.08 + i * 0.15, 0.28 + i * 0.15));
      return (
        <div key={i} style={{opacity: enter, display: 'flex', gap: 24, alignItems: 'flex-start', marginBottom: i === scene.bullets.length - 1 ? 0 : 34}}>
          <div style={{flex: '0 0 auto', width: 52, height: 52, marginTop: 4, background: OLIVE, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>
          <div style={{fontFamily: FONT, fontSize: 48, fontWeight: 700, lineHeight: 1.3, color: INK}}>{b}</div>
        </div>
      );
    })}
  </div>
);

const Bars = ({scene, time}) => (
  <div style={{border: `3px solid ${INK}`, background: '#fff', boxShadow: `14px 14px 0 ${OLIVE_LIGHT}`, padding: '44px 46px'}}>
    {scene.rows.map((row, i) => {
      const enter = ease(clamp01((time - row.at) / 0.7));
      return (
        <div key={i} style={{opacity: enter, marginBottom: i === scene.rows.length - 1 ? 0 : 36}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontFamily: FONT, marginBottom: 12}}>
            <div style={{fontSize: 42, fontWeight: 700, color: INK}}>{row.label}</div>
            <div style={{fontSize: 46, fontWeight: 900, color: i === 0 ? OLIVE : INK}}>{row.value}</div>
          </div>
          <div style={{height: 30, background: OLIVE_LIGHT}}>
            <div style={{height: '100%', width: `${row.pct * enter}%`, background: i === 0 ? OLIVE : '#a9b07e'}} />
          </div>
        </div>
      );
    })}
  </div>
);

const Compare = ({scene, progress}) => (
  <div>
    <div style={{display: 'flex', gap: 28}}>
      {[scene.bullets[0], scene.bullets[1]].map((b, i) => {
        const enter = ease(reveal(progress, 0.08 + i * 0.14, 0.3 + i * 0.14));
        return (
          <div key={i} style={{
            flex: 1, opacity: enter, transform: `translateY(${(1 - enter) * 28}px)`,
            border: `3px solid ${INK}`, background: i === 0 ? OLIVE_LIGHT : '#fff',
            boxShadow: `10px 10px 0 ${i === 0 ? YELLOW : OLIVE_LIGHT}`,
            padding: '40px 30px', textAlign: 'center', fontFamily: FONT,
          }}>
            <div style={{fontSize: 34, fontWeight: 900, color: OLIVE, letterSpacing: 2}}>OPTION {i + 1}</div>
            <div style={{fontSize: 54, fontWeight: 900, color: INK, marginTop: 14, lineHeight: 1.15}}>{b}</div>
          </div>
        );
      })}
    </div>
    <div style={{
      opacity: ease(reveal(progress, 0.4, 0.65)), marginTop: 36, background: OLIVE, color: '#fff',
      fontFamily: FONT, fontSize: 50, fontWeight: 900, textAlign: 'center', padding: '36px 30px', lineHeight: 1.25,
    }}>{scene.bullets[2]}</div>
  </div>
);

const Visual = ({scene, progress, time}) => {
  switch (scene.type) {
    case 'image': return <ImageCard scene={scene} progress={progress} />;
    case 'checklist': return <Checklist scene={scene} progress={progress} />;
    case 'bars': return <Bars scene={scene} time={time} />;
    case 'compare': return <Compare scene={scene} progress={progress} />;
    default: return <TextBox scene={scene} progress={progress} />;
  }
};

const Captions = ({scene, time}) => {
  const cue = scene.captions.find((c) => time >= c.start && time < c.end);
  if (!cue) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, bottom: 330, textAlign: 'center'}}>
      <span style={{
        display: 'inline-block', background: INK, color: '#fff', fontFamily: FONT,
        fontSize: 46, fontWeight: 900, letterSpacing: 1, lineHeight: 1.25,
        padding: '16px 30px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone',
      }}>{cue.text}</span>
    </div>
  );
};

export const Nifty50Reel = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const time = frame / fps;
  const scene = SCENES.find((s) => time >= s.start && time < s.end) || SCENES[SCENES.length - 1];
  const index = SCENES.indexOf(scene);
  const progress = clamp01((time - scene.start) / (scene.end - scene.start));
  const enter = ease(reveal(progress, 0, 0.08));

  return (
    <AbsoluteFill style={{background: '#ffffff'}}>
      <Audio src={staticFile('nifty-50/audio.wav')} />
      {/* faint Vox grid */}
      <AbsoluteFill style={{
        backgroundImage: 'linear-gradient(#f1f1ea 2px, transparent 2px), linear-gradient(90deg, #f1f1ea 2px, transparent 2px)',
        backgroundSize: '90px 90px',
      }} />
      <div style={{position: 'absolute', top: 0, left: 0, height: 12, width: `${(time / 201.73) * 100}%`, background: OLIVE}} />
      <div style={{position: 'absolute', left: 64, right: 64, top: 110, opacity: enter}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: FONT, marginBottom: 30}}>
          <div style={{fontSize: 34, fontWeight: 900, letterSpacing: 4, color: OLIVE}}>{scene.kicker}</div>
          <div style={{fontSize: 32, fontWeight: 700, color: GREY}}>{String(index + 1).padStart(2, '0')} / {SCENES.length}</div>
        </div>
        <Headline scene={scene} progress={progress} />
        <div style={{width: 150, height: 10, background: OLIVE, margin: '40px 0 48px'}} />
        <Visual scene={scene} progress={progress} time={time} />
      </div>
      <Captions scene={scene} time={time} />
      <div style={{position: 'absolute', left: 64, bottom: 250, fontFamily: FONT, fontSize: 30, fontWeight: 700, letterSpacing: 3, color: GREY}}>
        NIFTY 50 · INDIA STOCK MARKET
      </div>
    </AbsoluteFill>
  );
};
