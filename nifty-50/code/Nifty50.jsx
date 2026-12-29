import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {SCENES} from './scenes';

// Vox style per Mukesh (2026-12-29 + feedback): white background, bold black
// type, yellow + olive sparingly, ONE highlight max per scene. Captions cut
// right down: only a few short main phrases, placed in the MIDDLE, synced to
// voice. Script-based cards: a Nifty 50 card appears whenever the voice says
// Nifty 50; company cards use Mukesh's DP logos. Where no photo fits, clean
// 2D diagrams (bars, flow arrows, comparisons) with a pseudo-3D depth
// treatment (layered stacked cards, tilt + parallax, extruded edges).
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


// Pseudo-3D depth: stacked offset layers behind, gentle tilt that settles,
// parallax between layers. Subtle/professional on white.
// variant: '2d' = flat clean 2D diagrams/cards; 'pseudo3d' = depth/tilt/parallax.
const DepthContext = React.createContext(true);
const Pseudo3D = ({progress, children, tilt = 1}) => {
  const depth = React.useContext(DepthContext);
  if (!depth) return <div>{children}</div>;
  const enter = ease(reveal(progress, 0.02, 0.3));
  const rotY = (1 - enter) * 7 * tilt;
  const rotX = (1 - enter) * -4 * tilt;
  return (
    <div style={{perspective: 1400, position: 'relative'}}>
      <div style={{position: 'absolute', inset: 0, transform: `translate(${26 * enter}px, ${26 * enter}px) rotate(1.2deg)`, background: OLIVE_LIGHT, border: `3px solid ${INK}`, opacity: enter}} />
      <div style={{position: 'absolute', inset: 0, transform: `translate(${13 * enter}px, ${13 * enter}px) rotate(0.6deg)`, background: '#fbf6cf', border: `3px solid ${INK}`, opacity: enter}} />
      <div style={{position: 'relative', transform: `rotateY(${rotY}deg) rotateX(${rotX}deg) translateY(${(1 - enter) * 30}px)`, transformStyle: 'preserve-3d', opacity: enter}}>
        {children}
      </div>
    </div>
  );
};

const Logo = ({file, size = 92}) => (
  <div style={{flex: '0 0 auto', width: size, height: size, border: `3px solid ${INK}`, background: '#fff', overflow: 'hidden', boxShadow: `6px 6px 0 ${OLIVE_LIGHT}`}}>
    <Img src={staticFile(`nifty-50/img/${file}`)} style={{width: '100%', height: '100%', objectFit: 'contain', display: 'block', transform: file.endsWith('.avif') ? 'scale(2.1)' : undefined}} />
  </div>
);

// Reusable Nifty 50 card — shown whenever the voice mentions Nifty 50.
const NiftyCard = ({progress, chip, chipColor = OLIVE}) => {
  const depth = React.useContext(DepthContext);
  const enter = ease(reveal(progress, 0.05, 0.25));
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 22, marginBottom: 36,
      opacity: enter, transform: `translateX(${(1 - enter) * -40}px) rotate(${(1 - enter) * -2}deg)`,
      border: `3px solid ${INK}`, background: '#fff', padding: '18px 24px',
      boxShadow: depth ? `10px 10px 0 ${OLIVE_LIGHT}, 20px 20px 0 #f3f3e8` : `6px 6px 0 ${OLIVE_LIGHT}`,
    }}>
      <div style={{flex: '0 0 auto', width: 96, height: 96, background: OLIVE, color: '#fff', border: `3px solid ${INK}`, boxShadow: `6px 6px 0 ${YELLOW}`, fontFamily: FONT, fontWeight: 900, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>N50</div>
      <div style={{fontFamily: FONT}}>
        <div style={{fontSize: 52, fontWeight: 900, color: INK, lineHeight: 1}}>NIFTY 50</div>
        <div style={{fontSize: 30, fontWeight: 700, letterSpacing: 3, color: GREY, marginTop: 8}}>NSE · INDIA</div>
      </div>
      {chip ? (
        <div style={{marginLeft: 'auto', fontFamily: FONT, fontSize: 40, fontWeight: 900, color: '#fff', background: chipColor, padding: '14px 22px', border: `3px solid ${INK}`, boxShadow: `6px 6px 0 ${INK}`}}>{chip}</div>
      ) : null}
    </div>
  );
};

// Opening scene: Nifty card embedded with the spoken caption —
// "200 points perigindi" up chip, then "heavy correction" down chip.
const NiftyHero = ({scene, progress, time}) => {
  const up = time < 3.7;
  return (
    <div>
      <NiftyCard progress={progress} chip={up ? '▲ 200 PTS' : '▼ CORRECTION'} chipColor={up ? OLIVE : '#b3261e'} />
      <Pseudo3D progress={progress}>
        <div style={{border: `3px solid ${INK}`, background: '#fff', padding: 14}}>
          <Img src={staticFile(`nifty-50/img/${scene.image}`)} style={{width: '100%', maxHeight: 620, objectFit: 'contain', display: 'block'}} />
        </div>
      </Pseudo3D>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, lineHeight: 1.3, color: INK, marginTop: 40, borderLeft: `10px solid ${OLIVE}`, paddingLeft: 22}}>
        {scene.note}
      </div>
    </div>
  );
};

const CompanyCard = ({logo, name, value, dir, enter, small = false}) => { const depth = React.useContext(DepthContext); return (
  <div style={{
    flex: 1, opacity: enter,
    transform: `translateY(${(1 - enter) * 40 + (dir === 'down' ? 26 * enter : -14 * enter)}px) rotate(${dir === 'down' ? 1.5 * enter : -1.5 * enter}deg)`,
    border: `3px solid ${INK}`, background: '#fff', padding: small ? '20px 14px' : '28px 20px', textAlign: 'center',
    boxShadow: depth ? `8px 8px 0 ${dir === 'down' ? '#f2d7d5' : OLIVE_LIGHT}, 16px 16px 0 #f3f3e8` : `6px 6px 0 ${dir === 'down' ? '#f2d7d5' : OLIVE_LIGHT}`,
  }}>
    <div style={{display: 'flex', justifyContent: 'center'}}><Logo file={logo} size={small ? 110 : 150} /></div>
    <div style={{fontFamily: FONT, fontSize: small ? 34 : 40, fontWeight: 900, color: INK, marginTop: 16, lineHeight: 1.15}}>{name}</div>
    <div style={{fontFamily: FONT, fontSize: small ? 38 : 46, fontWeight: 900, color: dir === 'down' ? '#b3261e' : OLIVE, marginTop: 8}}>{value}</div>
  </div>
); };

// "Konni companies fall, higher-weightage companies rise, overall Nifty rises"
// — 2D diagram with DP cards moving down/up and the Nifty card rising.
const WeightageMove = ({scene, progress, time}) => {
  const fall = ease(clamp01((time - 44.6) / 0.8));
  const rise = ease(clamp01((time - 47.5) / 0.8));
  const overall = ease(clamp01((time - 49.5) / 0.8));
  return (
    <div>
      <div style={{display: 'flex', gap: 26}}>
        <CompanyCard logo="airtel.png" name="Konni companies" value="FALL ▼" dir="down" enter={fall} small />
        <CompanyCard logo="hdfc.png" name="HDFC Bank" value="RISE ▲" dir="up" enter={rise} small />
        <CompanyCard logo="reliance.png" name="Reliance" value="RISE ▲" dir="up" enter={rise} small />
      </div>
      <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 64, fontWeight: 900, color: OLIVE, margin: '26px 0 6px', opacity: overall}}>↓</div>
      <div style={{opacity: overall, transform: `translateY(${(1 - overall) * 30 - 10 * overall}px)`}}>
        <NiftyCard progress={progress} chip="OVERALL ▲" />
      </div>
    </div>
  );
};

// Top-5 weightage bars with DP logos, rows appear as each is spoken.
const CompanyBars = ({scene, time}) => (
  <Pseudo3D progress={clamp01((time - scene.start) / 3)}>
    <div style={{border: `3px solid ${INK}`, background: '#fff', padding: '40px 42px'}}>
      {scene.rows.map((row, i) => {
        const enter = ease(clamp01((time - row.at) / 0.7));
        return (
          <div key={i} style={{opacity: enter, transform: `translateX(${(1 - enter) * 36}px)`, display: 'flex', gap: 24, alignItems: 'center', marginBottom: i === scene.rows.length - 1 ? 0 : 34}}>
            <Logo file={row.logo} size={104} />
            <div style={{flex: 1}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontFamily: FONT, marginBottom: 10}}>
                <div style={{fontSize: 40, fontWeight: 700, color: INK}}>{row.label}</div>
                <div style={{fontSize: 46, fontWeight: 900, color: i === 0 ? OLIVE : INK}}>{row.value}</div>
              </div>
              <div style={{height: 28, background: OLIVE_LIGHT, border: `2px solid ${INK}`}}>
                <div style={{height: '100%', width: `${row.pct * enter}%`, background: i === 0 ? OLIVE : '#a9b07e'}} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </Pseudo3D>
);

// Top-3 DP cards + combined ~29% diagram bar.
const Top3 = ({scene, progress}) => {
  const bar = ease(reveal(progress, 0.35, 0.7));
  return (
    <div>
      <div style={{display: 'flex', gap: 26}}>
        <CompanyCard logo="hdfc.png" name="HDFC Bank" value="11.09%" dir="up" enter={ease(reveal(progress, 0.05, 0.3))} small />
        <CompanyCard logo="icici.png" name="ICICI Bank" value="9.99%" dir="up" enter={ease(reveal(progress, 0.18, 0.43))} small />
        <CompanyCard logo="reliance.png" name="Reliance" value="7.65%" dir="up" enter={ease(reveal(progress, 0.31, 0.56))} small />
      </div>
      <Pseudo3D progress={progress}>
        <div style={{border: `3px solid ${INK}`, background: '#fff', padding: '36px 40px', marginTop: 44}}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, marginBottom: 14}}>
            <div style={{fontSize: 40, fontWeight: 700, color: INK}}>Top 3 kalipi index weightage</div>
            <div style={{fontSize: 52, fontWeight: 900, color: OLIVE}}>≈29%</div>
          </div>
          <div style={{height: 44, background: OLIVE_LIGHT, border: `3px solid ${INK}`, display: 'flex'}}>
            <div style={{width: `${11.09 * bar}%`, background: OLIVE}} />
            <div style={{width: `${9.99 * bar}%`, background: '#8a955c'}} />
            <div style={{width: `${7.65 * bar}%`, background: YELLOW}} />
          </div>
          <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: GREY, marginTop: 16}}>Ee three lo major movement → Nifty meeda significant impact</div>
        </div>
      </Pseudo3D>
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
  <Pseudo3D progress={progress}><div style={{border: `3px solid ${INK}`, background: '#fff', boxShadow: `14px 14px 0 ${OLIVE_LIGHT}`, padding: '44px 46px'}}>
    {scene.bullets.map((b, i) => {
      const enter = ease(reveal(progress, 0.08 + i * 0.15, 0.28 + i * 0.15));
      return (
        <div key={i} style={{opacity: enter, display: 'flex', gap: 24, alignItems: 'flex-start', marginBottom: i === scene.bullets.length - 1 ? 0 : 34}}>
          <div style={{flex: '0 0 auto', width: 52, height: 52, marginTop: 4, background: OLIVE, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>
          <div style={{fontFamily: FONT, fontSize: 48, fontWeight: 700, lineHeight: 1.3, color: INK}}>{b}</div>
        </div>
      );
    })}
  </div></Pseudo3D>
);

const Bars = ({scene, time}) => (
  <Pseudo3D progress={clamp01((time - scene.start) / 3)}><div style={{border: `3px solid ${INK}`, background: '#fff', boxShadow: `14px 14px 0 ${OLIVE_LIGHT}`, padding: '44px 46px'}}>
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
  </div></Pseudo3D>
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
  let body;
  switch (scene.type) {
    case 'niftyHero': body = <NiftyHero scene={scene} progress={progress} time={time} />; break;
    case 'weightageMove': body = <WeightageMove scene={scene} progress={progress} time={time} />; break;
    case 'companyBars': body = <CompanyBars scene={scene} time={time} />; break;
    case 'top3': body = <Top3 scene={scene} progress={progress} />; break;
    case 'image': body = <ImageCard scene={scene} progress={progress} />; break;
    case 'checklist': body = <Checklist scene={scene} progress={progress} />; break;
    case 'bars': body = <Bars scene={scene} time={time} />; break;
    case 'compare': body = <Compare scene={scene} progress={progress} />; break;
    default: body = <TextBox scene={scene} progress={progress} />;
  }
  // Whenever the voice says "Nifty 50", the Nifty card is on screen.
  return (
    <div>
      {scene.niftyCard ? <NiftyCard progress={progress} /> : null}
      {body}
    </div>
  );
};

const Captions = ({scene, time}) => {
  const cue = scene.captions.find((c) => time >= c.start && time < c.end);
  if (!cue) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 1340, textAlign: 'center'}}>
      <span style={{
        display: 'inline-block', background: INK, color: '#fff', fontFamily: FONT,
        fontSize: 46, fontWeight: 900, letterSpacing: 1, lineHeight: 1.25,
        padding: '16px 30px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone',
      }}>{cue.text}</span>
    </div>
  );
};

export const Nifty50Reel = ({variant = 'pseudo3d'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const time = frame / fps;
  const scene = SCENES.find((s) => time >= s.start && time < s.end) || SCENES[SCENES.length - 1];
  const index = SCENES.indexOf(scene);
  const progress = clamp01((time - scene.start) / (scene.end - scene.start));
  const enter = ease(reveal(progress, 0, 0.08));

  return (
    <DepthContext.Provider value={variant !== '2d'}>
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
    </DepthContext.Provider>
  );
};

export const Nifty50Reel2D = () => <Nifty50Reel variant="2d" />;
export const Nifty50ReelPseudo3D = () => <Nifty50Reel variant="pseudo3d" />;
