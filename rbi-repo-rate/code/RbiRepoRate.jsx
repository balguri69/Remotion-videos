import React, {useEffect, useState} from 'react';
import {
  AbsoluteFill, Audio, Img, Sequence, continueRender, delayRender,
  Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';

// RBI Repo Rate — Angel One infographic discipline + @adibuildz story spine
// + Collin Sinnott numbered chapters/progress, on a dark dotted SaaS stage.
// NO captions. Headline key words only. Every object animates as itself.
// Timings from Mukesh's timestamp-script.txt (257.84s). Assets are optional:
// run copy-assets.mjs to bring his local Img/ + voiceover into public/;
// without them, clean text cards show and the video renders silent.

export const FPS = 30;
export const DURATION_IN_FRAMES = Math.ceil(259 * FPS);

const BLUE = '#1b4fd8';
const PALE = '#bcd0fb';
const RED = '#e23b3b';
const GREEN = '#159a5c';
const INK = '#101828';
const GREY = '#667085';

// [startSec, chapter, headlineBefore, headlineKey, headlineAfter, visual, keyColor]
const SCENES = [
  [0, 1, 'REPO RATE', 'UP', 'INFLATION DOWN?', 'hook', RED],
  [12.82, 1, 'BANKS ALSO', 'NEED MONEY', '', 'banks', BLUE],
  [18.86, 1, 'SBI FUNDS', 'SHORTAGE', '', 'shortage', RED],
  [22.28, 1, 'SECURITIES', '→ RBI', 'MONEY → SBI', 'flow', BLUE],
  [30.52, '1', 'SBI PAYS', 'INTEREST', 'TO RBI', 'interest', BLUE],
  [34.24, 1, 'THAT RATE =', 'REPO RATE', '', 'definition', BLUE],
  [39.08, 1, 'BORROWING COST', 'INCREASES', '', 'costup', RED],
  [44.1, 1, 'COST PASSED TO', 'CUSTOMERS', '', 'passon', RED],
  [48.54, 1, 'LOAN RATES', 'GO UP', '', 'loans', RED],
  [53.82, 2, 'PEOPLE HAVE', 'MORE MONEY', '', 'money', GREEN],
  [61.9, 2, 'SPENDING', 'INCREASES', '', 'spending', BLUE],
  [71.08, 2, 'DEMAND UP', 'SUPPLY SAME', '', 'demandsupply', RED],
  [77.78, 2, 'COMPANIES RAISE', 'PRICES', '', 'prices', RED],
  [83.7, 2, 'THAT IS', 'INFLATION', '', 'inflation', RED],
  [90.08, 3, 'RBI INCREASES', 'REPO RATE', '', 'rbiaction', BLUE],
  [94.64, 3, 'BANK COST', 'INCREASES', '', 'costup', RED],
  [99.02, 3, 'LOAN RATES', 'INCREASE', '', 'loans', RED],
  [102.38, 3, 'HOME LOAN', 'EXAMPLE', '', 'homeloan', BLUE],
  [107.68, 3, 'EMI', 'INCREASES', '', 'emi', RED],
  [113.46, 3, 'BUYING DECISION', 'POSTPONED', '', 'postpone', BLUE],
  [119.88, 3, 'BUSINESS LOANS', 'SLOW DOWN', '', 'business', BLUE],
  [126.48, 3, 'BORROWING · SPENDING', 'DEMAND ↓', '', 'cooling', GREEN],
  [131.26, 3, 'PRICE PRESSURE', 'DECREASES', '', 'pressure', GREEN],
  [135.14, 3, 'INFLATION COOLS', 'GRADUALLY', '', 'gradual', GREEN],
  [139.22, 3, 'NEW FD', 'HIGHER RETURNS', 'OLD FD: NO CHANGE', 'fd', GREEN],
  [146.22, 3, 'BORROWERS:', 'NEGATIVE IMPACT', '', 'borrowers', RED],
  [150.44, 4, 'REALLY', 'CONTROLLED?', '', 'question', BLUE],
  [158.06, 4, 'DEMAND-PULL vs', 'COST-PUSH', '', 'twotypes', BLUE],
  [164.16, 4, 'DEMAND-PULL:', 'DEMAND ↑ PRICES ↑', '', 'demandpull', RED],
  [174.64, 4, 'REPO RATE', 'COOLS IT', '', 'cools', GREEN],
  [182.7, 4, 'COST-PUSH:', 'CRUDE OIL ↑', '', 'oil', RED],
  [188.58, 4, 'PETROL · DIESEL · TRANSPORT', 'COSTS ↑', '', 'fuel', RED],
  [194.5, 4, 'GROCERIES TO FACTORY', 'PRICES ↑', '', 'chain', RED],
  [206.32, 4, 'PROBLEM =', 'PRODUCTION COST', 'NOT DEMAND', 'prodproblem', RED],
  [216.24, 4, 'NOT A COMPLETE', 'SOLUTION', '', 'notcomplete', BLUE],
  [220.48, 5, 'MAIN OBJECTIVE:', 'CONTROL INFLATION', '', 'objective', BLUE],
  [225.4, 5, '₹100 BUYS', 'LESS LATER', '', 'rupee100', RED],
  [234.26, 5, 'PRICE', 'STABILITY', '', 'stability', GREEN],
  [238.76, 5, 'GROWTH ALSO', 'IMPORTANT', '', 'growth', GREEN],
  [243.82, 5, 'HIGH RATES SLOW', 'ACTIVITY', '', 'slowactivity', RED],
  [247.76, 5, 'RBI CHALLENGE:', 'THE BALANCE', '', 'balance', BLUE],
  [254.74, 5, 'MONETARY POLICY =', 'BALANCE', '', 'ending', BLUE],
];
const CHAPTERS = ['REPO RATE', 'INFLATION', 'RBI ACTION', 'TWO TYPES', 'BALANCE'];

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const useT = () => { // seconds inside current scene
  const frame = useCurrentFrame();
  return frame / FPS;
};
const pop = (t, delay = 0) =>
  spring({frame: Math.max(0, (t - delay) * FPS), fps: FPS, config: {damping: 14, stiffness: 160}});
const grow = (t, delay = 0, dur = 0.9) =>
  interpolate(t, [delay, delay + dur], [0, 1], clamp);

// Optional assets manifest written by copy-assets.mjs into public/rbi-repo-rate/
const useManifest = () => {
  const [manifest, setManifest] = useState(null);
  const [handle] = useState(() => delayRender('rbi-assets'));
  useEffect(() => {
    let done = false;
    const finish = (m) => { if (!done) { done = true; setManifest(m); continueRender(handle); } };
    fetch(staticFile('rbi-repo-rate/assets.json'))
      .then((r) => (r.ok ? r.json() : null)).then(finish).catch(() => finish(null));
    const timer = setTimeout(() => finish(null), 4000);
    return () => clearTimeout(timer);
  }, [handle]);
  return manifest;
};

const LogoCard = ({manifest, name, label, color, delay = 0, size = 230}) => {
  const t = useT();
  const s = pop(t, delay);
  const file = manifest && manifest.images && manifest.images[name];
  return (
    <div style={{
      width: size, height: size * 0.72, background: '#fff', borderRadius: 28,
      border: `4px solid ${color}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
      transform: `scale(${s}) translateY(${Math.sin(t * 2 + delay * 5) * 6}px)`,
      boxShadow: '0 24px 50px rgba(0,0,0,0.35)', overflow: 'hidden', padding: 18, boxSizing: 'border-box',
    }}>
      {file
        ? <Img src={staticFile(`rbi-repo-rate/${file}`)} style={{maxWidth: '100%', maxHeight: '100%', objectFit: 'contain'}} />
        : <div style={{fontSize: 54, fontWeight: 900, color, letterSpacing: 1}}>{label}</div>}
    </div>
  );
};

const Pill = ({children, color = BLUE, delay = 0}) => {
  const t = useT();
  return (
    <div style={{
      background: color, color: '#fff', fontSize: 34, fontWeight: 800, letterSpacing: 2,
      padding: '12px 30px', borderRadius: 999, transform: `scale(${pop(t, delay)})`,
    }}>{children}</div>
  );
};

const Bar = ({label, to, color, delay = 0, value}) => {
  const t = useT();
  const g = grow(t, delay, 1.1);
  return (
    <div style={{width: 640}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 34, fontWeight: 800, color: INK}}>
        <span>{label}</span><span style={{color}}>{value}</span>
      </div>
      <div style={{height: 46, background: PALE, borderRadius: 14, marginTop: 8, overflow: 'hidden'}}>
        <div style={{height: '100%', width: `${to * g * 100}%`, background: color, borderRadius: 14}} />
      </div>
    </div>
  );
};

// Big arrow that draws itself; dir=1 up, -1 down
const BigArrow = ({color = RED, dir = 1, delay = 0, label}) => {
  const t = useT();
  const g = grow(t, delay, 1.2);
  const bob = Math.sin(t * 3) * 10 * dir;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateY(${bob}px)`}}>
      <svg width="300" height="340" viewBox="0 0 300 340">
        <path d={dir === 1 ? 'M60 310 L210 90' : 'M60 40 L210 260'} stroke={color} strokeWidth="42"
          strokeLinecap="round" fill="none" strokeDasharray="300" strokeDashoffset={300 * (1 - g)} />
        <path d={dir === 1 ? 'M150 60 L235 55 L225 140 Z' : 'M150 290 L235 295 L225 210 Z'}
          fill={color} opacity={g > 0.75 ? 1 : 0} />
      </svg>
      {label ? <div style={{fontSize: 64, fontWeight: 900, color}}>{label}</div> : null}
    </div>
  );
};

const Gauge = ({to = 0.8, color = BLUE, label = 'REPO RATE', delay = 0}) => {
  const t = useT();
  const g = grow(t, delay, 1.4);
  const angle = -110 + 220 * to * g + Math.sin(t * 6) * 2 * g;
  const pct = (to * g * 10).toFixed(1);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <svg width="520" height="330" viewBox="0 0 520 330">
        <path d="M60 300 A210 210 0 0 1 460 300" stroke={PALE} strokeWidth="44" fill="none" strokeLinecap="round" />
        <path d="M60 300 A210 210 0 0 1 460 300" stroke={color} strokeWidth="44" fill="none" strokeLinecap="round"
          strokeDasharray="660" strokeDashoffset={660 * (1 - to * g)} />
        <g transform={`rotate(${angle} 260 300)`}>
          <line x1="260" y1="300" x2="260" y2="130" stroke={INK} strokeWidth="16" strokeLinecap="round" />
        </g>
        <circle cx="260" cy="300" r="26" fill={INK} />
      </svg>
      <div style={{fontSize: 84, fontWeight: 900, color, marginTop: -34}}>{pct}%</div>
      <div style={{fontSize: 34, fontWeight: 800, letterSpacing: 3, color: GREY}}>{label}</div>
    </div>
  );
};

const Cursor = ({x, y, delay = 0, instant = false}) => {
  const t = useT();
  const g = instant ? 1 : grow(t, delay, 0.8);
  const click = t > delay + 0.8 ? 1 - 0.25 * Math.max(0, Math.sin((t - delay - 0.8) * 10)) * Math.exp(-(t - delay - 0.8) * 3) : 1;
  return (
    <div style={{
      position: 'absolute', left: interpolate(g, [0, 1], [x + 260, x]), top: interpolate(g, [0, 1], [y + 300, y]),
      transform: `scale(${click})`, zIndex: 5, pointerEvents: 'none',
    }}>
      <svg width="72" height="72" viewBox="0 0 72 72">
        <path d="M14 6 L58 36 L38 42 L48 64 L36 70 L26 48 L14 60 Z" fill="#fff" stroke={INK} strokeWidth="4" />
      </svg>
      {t > delay + 0.8 && t < delay + 1.6 ? (
        <div style={{
          position: 'absolute', left: -31, top: -39, width: 90, height: 90, borderRadius: '50%',
          border: `6px solid ${BLUE}`, opacity: 1 - (t - delay - 0.8) / 0.8,
          transform: `scale(${0.4 + (t - delay - 0.8)})`,
        }} />
      ) : null}
    </div>
  );
};

const Slider = ({label, to = 0.8, color = RED, delay = 0}) => {
  const t = useT();
  const g = grow(t, delay + 0.7, 1.2);
  const frac = 0.25 + (to - 0.25) * g;
  // Track geometry (fixed): label 44px line + 18px margin = track top 62,
  // track height 26 -> centre y = 75. Handle centre x = 660 * frac.
  // Cursor SVG tip is at (14, 6) inside its 72px box, so offset by that:
  // tip lands exactly on the handle centre and drags with it.
  const arrive = grow(t, delay, 0.7);
  const tipX = 660 * frac + (1 - arrive) * 260;
  const tipY = 75 + (1 - arrive) * 300;
  return (
    <div style={{width: 660, position: 'relative'}}>
      <div style={{fontSize: 36, lineHeight: '44px', fontWeight: 800, color: INK, marginBottom: 18}}>{label}</div>
      <div style={{height: 26, background: PALE, borderRadius: 999, position: 'relative'}}>
        <div style={{height: '100%', width: `${frac * 100}%`, background: color, borderRadius: 999}} />
        <div style={{
          position: 'absolute', top: -22, left: `calc(${frac * 100}% - 35px)`,
          width: 70, height: 70, boxSizing: 'border-box', borderRadius: '50%', background: '#fff', border: `7px solid ${color}`,
          boxShadow: '0 10px 24px rgba(0,0,0,0.3)',
        }} />
      </div>
      <Cursor x={tipX - 14} y={tipY - 6} delay={delay} instant />
    </div>
  );
};

// Simple code-drawn objects, each moving as itself
const House = ({scale = 1, delay = 0}) => {
  const t = useT();
  return (
    <svg width={240 * scale} height={210 * scale} viewBox="0 0 240 210"
      style={{transform: `scale(${pop(t, delay)}) translateY(${Math.sin(t * 2.4 + delay * 4) * 7}px)`}}>
      <path d="M20 105 L120 20 L220 105" stroke={BLUE} strokeWidth="20" fill="none" strokeLinecap="round" />
      <rect x="48" y="100" width="144" height="95" rx="10" fill={PALE} />
      <rect x="100" y="135" width="42" height="60" rx="6" fill={BLUE} />
      <rect x="62" y="118" width="30" height="30" fill="#fff" /><rect x="150" y="118" width="30" height="30" fill="#fff" />
    </svg>
  );
};
const Car = ({scale = 1, delay = 0, drive = true, color = RED}) => {
  const t = useT();
  const x = drive ? Math.sin(t * 1.6 + delay * 3) * 36 : 0;
  return (
    <svg width={300 * scale} height={150 * scale} viewBox="0 0 300 150"
      style={{transform: `scale(${pop(t, delay)}) translateX(${x}px)`}}>
      <path d="M25 100 L55 55 Q60 42 85 40 L190 40 Q215 42 235 70 L270 82 Q282 88 280 100 L278 112 L22 112 Z" fill={color} />
      <rect x="88" y="50" width="52" height="34" rx="6" fill="#dff0ff" /><rect x="150" y="50" width="46" height="34" rx="6" fill="#dff0ff" />
      {[72, 222].map((cx) => (
        <g key={cx} transform={`rotate(${drive ? t * 140 : 0} ${cx} 116)`}>
          <circle cx={cx} cy="116" r="26" fill={INK} /><circle cx={cx} cy="116" r="10" fill="#fff" />
          <line x1={cx - 20} y1="116" x2={cx + 20} y2="116" stroke="#fff" strokeWidth="6" />
        </g>
      ))}
    </svg>
  );
};
const Shop = ({delay = 0}) => {
  const t = useT();
  return (
    <svg width="250" height="220" viewBox="0 0 250 220"
      style={{transform: `scale(${pop(t, delay)}) translateY(${Math.sin(t * 2.2 + 1) * 7}px)`}}>
      <path d="M25 70 L45 25 L205 25 L225 70 Q200 92 175 70 Q150 92 125 70 Q100 92 75 70 Q50 92 25 70Z" fill={BLUE} />
      <rect x="42" y="82" width="166" height="118" rx="10" fill={PALE} />
      <rect x="95" y="125" width="60" height="75" fill={INK} />
      <rect x="56" y="100" width="40" height="40" fill="#fff" /><rect x="156" y="100" width="40" height="40" fill="#fff" />
    </svg>
  );
};
const Bag = ({delay = 0, label = '₹'}) => {
  const t = useT();
  return (
    <div style={{
      width: 170, height: 200, background: BLUE, borderRadius: '18px 18px 34px 34px', color: '#fff',
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 84, fontWeight: 900,
      transform: `scale(${pop(t, delay)}) rotate(${Math.sin(t * 3 + delay * 4) * 7}deg)`,
      transformOrigin: '50% 0%',
    }}>{label}</div>
  );
};
const Plane = ({delay = 0}) => {
  const t = useT();
  const g = grow(t, delay, 2.4);
  return (
    <div style={{fontSize: 150, transform: `translate(${interpolate(g, [0, 1], [-320, 320])}px, ${Math.sin(t * 3) * 18 - g * 60}px) rotate(8deg)`}}>✈️</div>
  );
};
const Truck = ({delay = 0}) => {
  const t = useT();
  const g = grow(t, delay, 2.6);
  return (
    <svg width="420" height="190" viewBox="0 0 420 190"
      style={{transform: `translateX(${interpolate(g, [0, 1], [-260, 200])}px)`}}>
      <rect x="15" y="30" width="240" height="105" rx="12" fill={BLUE} />
      <path d="M255 70 L330 70 L385 115 L385 135 L255 135Z" fill={INK} />
      <rect x="320" y="82" width="42" height="34" fill="#dff0ff" />
      {[80, 200, 325].map((cx) => (
        <g key={cx} transform={`rotate(${t * 220} ${cx} 148)`}>
          <circle cx={cx} cy="148" r="30" fill={INK} /><circle cx={cx} cy="148" r="12" fill="#fff" />
          <line x1={cx - 24} y1="148" x2={cx + 24} y2="148" stroke="#fff" strokeWidth="7" />
        </g>
      ))}
      <text x="70" y="100" fontSize="52" fontWeight="900" fill="#fff">₹↑</text>
    </svg>
  );
};
const Barrel = ({delay = 0}) => {
  const t = useT();
  const g = grow(t, delay, 1.6);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <svg width="240" height="320" viewBox="0 0 240 320"
        style={{transform: `scale(${pop(t, delay)}) rotate(${Math.sin(t * 2) * 2}deg)`}}>
        <defs><clipPath id="barrelClip"><rect x="35" y="25" width="170" height="270" rx="26" /></clipPath></defs>
        <rect x="35" y="25" width="170" height="270" rx="26" fill="#e8edf5" />
        <rect x="35" y={295 - 240 * g} width="170" height={240 * g} fill={INK} clipPath="url(#barrelClip)" />
        {[80, 160, 240].map((y) => <line key={y} x1="35" y1={y} x2="205" y2={y} stroke={GREY} strokeWidth="8" />)}
        <text x="78" y="180" fontSize="58" fontWeight="900" fill="#fff">OIL</text>
      </svg>
      <div style={{fontSize: 72, fontWeight: 900, color: RED}}>+{Math.round(48 * g)}%</div>
    </div>
  );
};
const Pump = ({delay = 0}) => {
  const t = useT();
  const g = grow(t, delay, 1.8);
  return (
    <div style={{
      width: 250, height: 360, background: RED, borderRadius: 30, padding: 24, boxSizing: 'border-box',
      transform: `scale(${pop(t, delay)})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18,
    }}>
      <div style={{background: '#fff', borderRadius: 16, width: '100%', textAlign: 'center', padding: '18px 0'}}>
        <div style={{fontSize: 64, fontWeight: 900, color: INK}}>₹{(94 + 14 * g).toFixed(1)}</div>
        <div style={{fontSize: 26, fontWeight: 800, color: GREY, letterSpacing: 2}}>PETROL / L</div>
      </div>
      <div style={{fontSize: 76}}>⛽</div>
    </div>
  );
};

// Logo as the node identity in flow diagrams (Mukesh: logo hero, tiny label under)
const LogoNode = ({manifest, name, label, color, delay = 0, size = 215}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
    <LogoCard manifest={manifest} name={name} label={label} color={color} delay={delay} size={size} />
    <div style={{fontSize: 28, fontWeight: 800, letterSpacing: 3, color: GREY}}>{label}</div>
  </div>
);
// Generic "bank" = the three supplied bank logos together, not text
const BankNode = ({manifest, delay = 0}) => {
  const t = useT();
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
      <div style={{
        display: 'flex', gap: 10, background: '#fff', borderRadius: 28, padding: 16,
        border: `4px solid ${BLUE}`, boxShadow: '0 24px 50px rgba(0,0,0,0.35)',
        transform: `scale(${pop(t, delay)}) translateY(${Math.sin(t * 2 + 1) * 6}px)`,
      }}>
        {[['sbi', 'SBI', BLUE], ['hdfc', 'HDFC', '#004c8f'], ['icici', 'ICICI', '#b02a30']].map(([name, label, color]) => {
          const file = manifest && manifest.images && manifest.images[name];
          return (
            <div key={name} style={{
              width: 84, height: 76, borderRadius: 16, border: `3px solid ${color}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', padding: 8, boxSizing: 'border-box',
            }}>
              {file
                ? <Img src={staticFile(`rbi-repo-rate/${file}`)} style={{maxWidth: '100%', maxHeight: '100%', objectFit: 'contain'}} />
                : <div style={{fontSize: 30, fontWeight: 900, color}}>{label}</div>}
            </div>
          );
        })}
      </div>
      <div style={{fontSize: 28, fontWeight: 800, letterSpacing: 3, color: GREY}}>BANKS</div>
    </div>
  );
};
// Customers = animated people icons, not a text box
const CustomersNode = ({delay = 0, label = 'CUSTOMERS'}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, width: 260}}>
    <div style={{transform: 'scale(0.82)', height: 140, display: 'flex', alignItems: 'flex-start'}}><People delay={delay} count={3} /></div>
    <div style={{fontSize: 28, fontWeight: 800, letterSpacing: 3, color: GREY}}>{label}</div>
  </div>
);
// Flow between two visual nodes with a flipping coin travelling across
const Flow = ({left, right, color = BLUE, delay = 0, coin = '₹'}) => {
  const t = useT();
  const g = grow(t, delay, 1.6);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
      {left}
      <div style={{position: 'relative', width: 150, height: 90, flexShrink: 0}}>
        <div style={{position: 'absolute', top: 40, width: '100%', borderTop: `8px dashed ${color}`}} />
        <div style={{
          position: 'absolute', left: `${g * 44}%`, top: 0, width: 84, height: 84, borderRadius: '50%',
          background: '#f6c343', border: '6px solid #d99a16', color: '#7a5200', fontSize: 46, fontWeight: 900,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transform: `rotateY(${t * 240}deg)`,
        }}>{coin}</div>
      </div>
      {right}
    </div>
  );
};
const Doc = ({label, delay = 0}) => {
  const t = useT();
  const g = grow(t, delay, 1.4);
  return (
    <div style={{
      width: 300, height: 380, background: '#fff', borderRadius: 22, border: `4px solid ${PALE}`,
      padding: 30, boxSizing: 'border-box', transform: `scale(${pop(t, delay)}) rotate(-3deg)`,
      boxShadow: '0 24px 50px rgba(0,0,0,0.3)',
    }}>
      <div style={{fontSize: 36, fontWeight: 900, color: BLUE, letterSpacing: 1}}>{label}</div>
      {[0.9, 0.75, 0.85, 0.6].map((w, i) => (
        <div key={i} style={{
          height: 20, borderRadius: 10, background: PALE, marginTop: 30,
          width: `${w * grow(t, delay + 0.3 + i * 0.25, 0.7) * 100}%`,
        }} />
      ))}
      <div style={{
        marginTop: 36, display: 'inline-block', border: `5px solid ${GREEN}`, color: GREEN,
        fontSize: 32, fontWeight: 900, padding: '6px 18px', borderRadius: 12,
        transform: `rotate(-8deg) scale(${g})`, opacity: g,
      }}>COLLATERAL</div>
    </div>
  );
};
const Calendar = ({delay = 0}) => {
  const t = useT();
  const g = grow(t, delay, 1.6);
  const month = 1 + Math.floor(g * 11);
  return (
    <div style={{
      width: 380, background: '#fff', borderRadius: 30, overflow: 'hidden',
      transform: `scale(${pop(t, delay)}) perspective(700px) rotateX(${Math.sin(t * 5) * 4}deg)`,
      boxShadow: '0 24px 50px rgba(0,0,0,0.3)', textAlign: 'center',
    }}>
      <div style={{background: RED, color: '#fff', fontSize: 40, fontWeight: 900, padding: 18, letterSpacing: 3}}>
        EMI · MONTH {month}
      </div>
      <div style={{fontSize: 96, fontWeight: 900, color: INK, padding: '36px 0 8px'}}>
        ₹{Math.round(18500 + 3200 * g).toLocaleString('en-IN')}
      </div>
      <div style={{fontSize: 34, fontWeight: 800, color: RED, paddingBottom: 34}}>EVERY MONTH ↑</div>
    </div>
  );
};
const Clock = ({delay = 0}) => {
  const t = useT();
  return (
    <svg width="300" height="300" viewBox="0 0 300 300" style={{transform: `scale(${pop(t, delay)})`}}>
      <circle cx="150" cy="150" r="132" fill="#fff" stroke={BLUE} strokeWidth="16" />
      <line x1="150" y1="150" x2="150" y2="70" stroke={INK} strokeWidth="14" strokeLinecap="round"
        transform={`rotate(${Math.sin(t * 2) * 14} 150 150)`} />
      <line x1="150" y1="150" x2="215" y2="150" stroke={RED} strokeWidth="12" strokeLinecap="round" />
      <circle cx="150" cy="150" r="16" fill={INK} />
    </svg>
  );
};
const Factory = ({delay = 0, slow = false}) => {
  const t = useT();
  const speed = slow ? Math.max(0.15, 1.6 - t * 0.35) : 1.6;
  return (
    <svg width="420" height="300" viewBox="0 0 420 300" style={{transform: `scale(${pop(t, delay)})`}}>
      <rect x="60" y="40" width="52" height="150" fill={GREY} />
      <circle cx="86" cy={30 - (t * 30 * speed) % 40} r="20" fill={PALE} opacity="0.8" />
      <path d="M40 290 L40 180 L140 130 L140 180 L240 130 L240 180 L380 180 L380 290Z" fill={BLUE} />
      {[90, 180, 270].map((x) => <rect key={x} x={x} y="215" width="52" height="52" fill="#fff" />)}
      <g transform={`rotate(${t * 90 * speed} 330 110)`}>
        {[0, 60, 120].map((a) => (
          <rect key={a} x="318" y="62" width="24" height="96" rx="10" fill={INK} transform={`rotate(${a} 330 110)`} />
        ))}
        <circle cx="330" cy="110" r="20" fill="#fff" />
      </g>
    </svg>
  );
};
const Scale = ({delay = 0, tiltTo = 0}) => {
  const t = useT();
  const g = grow(t, delay, 1.8);
  const tilt = tiltTo * g + Math.sin(t * 2.2) * 2.5 * (1 - g * 0.6);
  return (
    <div style={{width: 720, height: 430, position: 'relative'}}>
      <div style={{
        position: 'absolute', left: 60, right: 60, top: 70, height: 18, background: INK, borderRadius: 10,
        transform: `rotate(${tilt}deg)`, transformOrigin: '50% 50%',
      }}>
        {[0, 1].map((side) => (
          <div key={side} style={{
            position: 'absolute', [side ? 'right' : 'left']: -70, top: 0, width: 220,
            transform: `rotate(${-tilt}deg)`, transformOrigin: '50% 0', textAlign: 'center',
          }}>
            <svg width="220" height="120" viewBox="0 0 220 120">
              <line x1="110" y1="0" x2="25" y2="85" stroke={GREY} strokeWidth="6" />
              <line x1="110" y1="0" x2="195" y2="85" stroke={GREY} strokeWidth="6" />
              <path d="M10 85 A100 55 0 0 0 210 85Z" fill={side ? GREEN : RED} />
            </svg>
            <div style={{fontSize: 36, fontWeight: 900, color: side ? GREEN : RED, marginTop: 4}}>
              {side ? 'GROWTH' : 'INFLATION'}
            </div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: '50%', top: 60, width: 22, height: 300, background: INK, transform: 'translateX(-50%)', borderRadius: 10}} />
      <div style={{position: 'absolute', left: '50%', bottom: 18, width: 300, height: 26, background: INK, transform: 'translateX(-50%)', borderRadius: 13}} />
      <div style={{position: 'absolute', left: '50%', top: 42, width: 44, height: 44, background: BLUE, borderRadius: '50%', transform: 'translateX(-50%)'}} />
    </div>
  );
};
const GrowthLine = ({delay = 0, color = GREEN, down = false}) => {
  const t = useT();
  const g = grow(t, delay, 1.6);
  return (
    <svg width="640" height="330" viewBox="0 0 640 330">
      {[70, 150, 230].map((y) => <line key={y} x1="30" y1={y} x2="610" y2={y} stroke={PALE} strokeWidth="4" />)}
      <path d={down ? 'M40 70 L200 120 L360 185 L590 275' : 'M40 280 L200 225 L360 150 L590 60'}
        stroke={color} strokeWidth="20" fill="none" strokeLinecap="round"
        strokeDasharray="700" strokeDashoffset={700 * (1 - g)} />
      <circle cx={40 + 550 * g} cy={down ? 70 + 205 * g : 280 - 220 * g} r="24" fill={color} stroke="#fff" strokeWidth="8" />
    </svg>
  );
};
const People = ({delay = 0, count = 5}) => {
  const t = useT();
  return (
    <div style={{display: 'flex', gap: 26}}>
      {Array.from({length: count}).map((_, i) => (
        <div key={i} style={{
          transform: `scale(${pop(t, delay + i * 0.14)}) translateY(${Math.abs(Math.sin(t * 4 + i)) * -16}px)`,
          textAlign: 'center',
        }}>
          <div style={{width: 62, height: 62, borderRadius: '50%', background: i % 2 ? BLUE : INK, margin: '0 auto'}} />
          <div style={{width: 88, height: 96, borderRadius: '40px 40px 18px 18px', background: i % 2 ? PALE : '#cbd5e1', marginTop: 8}} />
        </div>
      ))}
    </div>
  );
};
const PriceTag = ({price, delay = 0, color = RED}) => {
  const t = useT();
  return (
    <div style={{
      background: color, color: '#fff', fontSize: 58, fontWeight: 900, padding: '20px 40px',
      borderRadius: '14px 44px 44px 14px', transform: `scale(${pop(t, delay)}) rotate(${Math.sin(t * 3 + delay * 5) * 5}deg)`,
      boxShadow: '0 18px 36px rgba(0,0,0,0.3)',
    }}>{price}</div>
  );
};
const BuildingPhoto = ({manifest, delay = 0, height = 430}) => {
  const t = useT();
  const file = manifest && manifest.images && manifest.images.building;
  return (
    <div style={{
      width: 720, height, borderRadius: 34, overflow: 'hidden', position: 'relative',
      border: `5px solid ${BLUE}`, boxShadow: '0 30px 60px rgba(0,0,0,0.4)',
      transform: `scale(${pop(t, delay)})`,
    }}>
      {file ? (
        <Img src={staticFile(`rbi-repo-rate/${file}`)}
          style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.06 + t * 0.012})`}} />
      ) : (
        <div style={{
          width: '100%', height: '100%', background: `linear-gradient(160deg, ${BLUE}, ${INK})`, color: '#fff',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10,
        }}>
          <div style={{fontSize: 120, fontWeight: 900, letterSpacing: 6}}>RBI</div>
          <div style={{fontSize: 34, fontWeight: 700, letterSpacing: 4}}>RESERVE BANK OF INDIA</div>
        </div>
      )}
      <div style={{position: 'absolute', left: 24, bottom: 24}}><Pill delay={delay + 0.3}>RBI · MUMBAI</Pill></div>
    </div>
  );
};

const Row = ({children, gap = 34}) => (
  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap}}>{children}</div>
);
const Col = ({children, gap = 36}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap}}>{children}</div>
);

const Visual = ({kind, manifest}) => {
  const t = useT();
  switch (kind) {
    case 'hook': return <Col><BuildingPhoto manifest={manifest} height={400} />
      <Row gap={24}><div style={{transform:'scale(0.86)'}}><Gauge to={0.82} delay={0.5} /></div><BigArrow color={RED} dir={1} delay={1.4} label="PRICES?" /></Row></Col>;
    case 'banks': return <Col>
      <Row><LogoCard manifest={manifest} name="sbi" label="SBI" color={BLUE} />
        <LogoCard manifest={manifest} name="hdfc" label="HDFC" color="#004c8f" delay={0.2} />
        <LogoCard manifest={manifest} name="icici" label="ICICI" color="#b02a30" delay={0.4} /></Row>
      <Flow delay={0.8} left={<BankNode manifest={manifest} delay={0.8} />}
        right={<Col gap={10}><Bag delay={1} /><div style={{fontSize: 28, fontWeight: 800, letterSpacing: 3, color: GREY}}>MONEY?</div></Col>} /></Col>;
    case 'shortage': return <Col><LogoCard manifest={manifest} name="sbi" label="SBI" color={BLUE} size={300} />
      <Gauge to={0.16} color={RED} label="FUNDS" delay={0.4} /><Pill color={RED} delay={1}>SHORTAGE</Pill></Col>;
    case 'flow': return <Col><Doc label="SECURITIES" />
      <Flow delay={0.7} coin="📄"
        left={<LogoNode manifest={manifest} name="sbi" label="SBI" color={BLUE} delay={0.7} />}
        right={<LogoNode manifest={manifest} name="rbi" label="RBI" color={INK} delay={0.9} />} />
      <Flow delay={2} color={GREEN}
        left={<LogoNode manifest={manifest} name="rbi" label="RBI" color={INK} delay={2} />}
        right={<LogoNode manifest={manifest} name="sbi" label="SBI" color={BLUE} delay={2.2} />} /></Col>;
    case 'interest': return <Col><Flow delay={0.3}
        left={<LogoNode manifest={manifest} name="sbi" label="SBI" color={BLUE} delay={0.3} size={240} />}
        right={<LogoNode manifest={manifest} name="rbi" label="RBI" color={INK} delay={0.5} size={240} />} />
      <div style={{fontSize: 150, fontWeight: 900, color: BLUE, transform: `scale(${pop(t, 1)})`}}>%</div>
      <Pill delay={1.3}>INTEREST PAYMENT</Pill></Col>;
    case 'definition': return <Col><Gauge to={0.62} delay={0.3} />
      <Flow delay={1.2}
        left={<LogoNode manifest={manifest} name="rbi" label="RBI" color={INK} delay={1.2} size={200} />}
        right={<BankNode manifest={manifest} delay={1.4} />} /></Col>;
    case 'costup': return <Col><BankNode manifest={manifest} delay={0.1} />
      <Slider label="REPO RATE" to={0.85} delay={0.3} />
      <Bar label="BANK BORROWING COST" to={0.88} color={RED} delay={1.4} value="↑" /></Col>;
    case 'passon': return <Col>
      <Flow delay={0.3} color={RED}
        left={<BankNode manifest={manifest} delay={0.3} />}
        right={<CustomersNode delay={0.6} />} />
      <PriceTag price="COST ↑" delay={1.4} /></Col>;
    case 'loans': return <Col><Row><House scale={0.95} /><Car scale={0.95} delay={0.2} /><Shop delay={0.4} /></Row>
      <Row><PriceTag price="HOME %" delay={0.8} /><PriceTag price="CAR %" delay={1} /><PriceTag price="BIZ %" delay={1.2} /></Row></Col>;
    case 'money': return <Col><People delay={0.2} />
      <Row><Bag delay={0.7} /><Bag delay={0.9} label="₹₹" /><Bag delay={1.1} /></Row></Col>;
    case 'spending': return <Col><Row><House /><Car delay={0.2} /></Row>
      <Row gap={60}><Bag delay={0.9} label="🛍" /><div style={{fontSize: 130, transform: `translateY(${Math.sin(t * 3) * 12}px)`}}>🍽️</div></Row>
      <Plane delay={1.4} /></Col>;
    case 'demandsupply': return <Col gap={54}>
      <Bar label="DEMAND" to={0.94} color={RED} delay={0.3} value="↑↑" />
      <Bar label="SUPPLY" to={0.42} color={BLUE} delay={0.9} value="→" /></Col>;
    case 'prices': return <Col><Factory delay={0.2} />
      <Row><PriceTag price="₹100" delay={0.8} color={BLUE} /><PriceTag price="₹120" delay={1.3} /><PriceTag price="₹145" delay={1.8} /></Row></Col>;
    case 'inflation': return <Col><BigArrow color={RED} dir={1} delay={0.3} label="PRICES ↑" />
      <Pill color={RED} delay={1.2}>GOODS + SERVICES</Pill></Col>;
    case 'rbiaction': return <Col><BuildingPhoto manifest={manifest} height={380} />
      <Row gap={30}><LogoNode manifest={manifest} name="rbi" label="RBI" color={INK} delay={0.5} size={190} />
        <div style={{width: 475, height: 95, overflow: 'visible'}}><div style={{transform: 'scale(0.72)', transformOrigin: '0 0'}}>
          <Slider label="REPO RATE" to={0.88} color={BLUE} delay={0.7} /></div></div></Row></Col>;
    case 'homeloan': return <Col><House scale={1.5} />
      <Flow delay={0.8}
        left={<BankNode manifest={manifest} delay={0.8} />}
        right={<CustomersNode delay={1.1} label="HOME LOAN" />} /></Col>;
    case 'emi': return <Col><Calendar delay={0.3} /><Row><House scale={0.8} delay={0.8} /><Car scale={0.8} delay={1} /></Row></Col>;
    case 'postpone': return <Col><Clock delay={0.2} />
      <Row><House scale={0.85} delay={0.6} /><Car scale={0.85} delay={0.8} drive={false} />
        <div style={{fontSize: 120, transform: `scale(${pop(t, 1)})`}}>🏍️</div></Row>
      <Pill delay={1.3}>WAIT…</Pill></Col>;
    case 'business': return <Col><Factory delay={0.2} slow /><Pill delay={1}>NEW PROJECTS · MACHINERY</Pill></Col>;
    case 'cooling': return <Col gap={48}>
      <Bar label="BORROWING" to={0.34} color={GREEN} delay={0.3} value="↓" />
      <Bar label="SPENDING" to={0.4} color={GREEN} delay={0.8} value="↓" />
      <Bar label="DEMAND" to={0.3} color={GREEN} delay={1.3} value="↓" /></Col>;
    case 'pressure': return <Col><BigArrow color={GREEN} dir={-1} delay={0.3} label="PRESSURE ↓" />
      <Factory delay={1} /></Col>;
    case 'gradual': return <Col><GrowthLine color={GREEN} down delay={0.3} />
      <Pill color={GREEN} delay={1.2}>STEP BY STEP</Pill></Col>;
    case 'fd': return <Col gap={30}><BankNode manifest={manifest} delay={0.1} /><Row gap={44}>
      <Col gap={24}><Doc label="NEW FD" /><PriceTag price="RETURNS ↑" delay={0.9} color={GREEN} /></Col>
      <Col gap={24}><Doc label="OLD FD" delay={0.4} /><Pill color={GREY} delay={1.2}>NO CHANGE</Pill></Col></Row></Col>;
    case 'borrowers': return <Col>
      <Flow delay={0.2} color={RED}
        left={<BankNode manifest={manifest} delay={0.2} />}
        right={<CustomersNode delay={0.5} label="BORROWERS" />} />
      <BigArrow color={RED} dir={1} delay={0.9} label="EMI ↑" /></Col>;
    case 'question': return <Col><div style={{
        fontSize: 300, fontWeight: 900, color: BLUE,
        transform: `scale(${pop(t, 0.2)}) rotate(${Math.sin(t * 3) * 6}deg)`,
      }}>?</div><Gauge to={0.8} delay={0.8} /></Col>;
    case 'twotypes': return <Row gap={44}>
      <Col gap={26}><People delay={0.2} count={3} /><Pill color={RED} delay={0.8}>DEMAND-PULL</Pill></Col>
      <div style={{fontSize: 64, fontWeight: 900, color: INK}}>VS</div>
      <Col gap={26}><Barrel delay={0.4} /><Pill color={INK} delay={1}>COST-PUSH</Pill></Col></Row>;
    case 'demandpull': return <Col><People delay={0.2} />
      <Row><Bag delay={0.7} /><BigArrow color={RED} dir={1} delay={1} label="PRICES" /></Row></Col>;
    case 'cools': return <Col><Slider label="REPO RATE" to={0.85} color={BLUE} delay={0.2} />
      <BigArrow color={GREEN} dir={-1} delay={1.4} label="INFLATION ↓" /></Col>;
    case 'oil': return <Col><Barrel delay={0.3} /><Pill color={RED} delay={1.2}>INTERNATIONAL MARKET</Pill></Col>;
    case 'fuel': return <Col><Row gap={60}><Pump delay={0.3} /><Barrel delay={0.6} /></Row><Truck delay={1.2} /></Col>;
    case 'chain': return <Col><Truck delay={0.2} />
      <Row><Bag delay={0.9} label="🥦" /><div style={{fontSize: 90, fontWeight: 900, color: RED}}>→</div>
        <Factory delay={1.2} /></Row>
      <PriceTag price="ALL PRICES ↑" delay={1.8} /></Col>;
    case 'prodproblem': return <Col><Factory delay={0.2} />
      <Row><Pill color={RED} delay={0.9}>PRODUCTION COST</Pill>
        <div style={{fontSize: 64, fontWeight: 900, color: GREY, textDecoration: 'line-through'}}>DEMAND</div></Row></Col>;
    case 'notcomplete': return <Col><Gauge to={0.8} delay={0.3} />
      <div style={{fontSize: 120, fontWeight: 900, color: RED, transform: `scale(${pop(t, 1.1)}) rotate(-8deg)`}}>✕</div>
      <Pill delay={1.4}>EVERY INFLATION ≠ SOLVED</Pill></Col>;
    case 'objective': return <Col><BuildingPhoto manifest={manifest} height={400} />
      <BigArrow color={GREEN} dir={-1} delay={0.8} label="INFLATION" /></Col>;
    case 'rupee100': return <Col>
      <div style={{
        width: 560, height: 300, borderRadius: 28, background: 'linear-gradient(135deg,#7b5ea7,#4a3577)',
        color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        transform: `scale(${pop(t, 0.2) * (1 - grow(t, 1.2, 1.6) * 0.28)}) rotate(${Math.sin(t * 2) * 2}deg)`,
        boxShadow: '0 30px 60px rgba(0,0,0,0.4)',
      }}>
        <div style={{fontSize: 130, fontWeight: 900}}>₹100</div>
        <div style={{fontSize: 32, letterSpacing: 4, fontWeight: 700}}>PURCHASING POWER ↓</div>
      </div>
      <Row><Bag delay={0.8} label="🛒" /><Bag delay={1.1} label="🍞" /></Row></Col>;
    case 'stability': return <Col><GrowthLine color={GREEN} delay={0.3} />
      <Pill color={GREEN} delay={1.1}>PRICES STEADY</Pill></Col>;
    case 'growth': return <Col><GrowthLine color={GREEN} delay={0.3} /><Factory delay={0.9} /></Col>;
    case 'slowactivity': return <Col><Gauge to={0.92} color={RED} delay={0.2} />
      <Factory delay={0.9} slow /></Col>;
    case 'balance': return <Col><Scale delay={0.3} tiltTo={0} />
      <Pill delay={1.4}>CONTROL INFLATION + GROWTH</Pill></Col>;
    case 'ending': return <Col><BuildingPhoto manifest={manifest} height={420} />
      <Scale delay={0.7} tiltTo={0} /></Col>;
    default: return <Gauge />;
  }
};

// ---- Camera version (@adibuildz grammar): pan across canvas, push-in,
// pull-back, parallax. No whip/roll. Identity when camera=false. ----
const CAMERA_MOVES = {
  hook:'push', shortage:'push', definition:'push', inflation:'push',
  question:'push', oil:'push', notcomplete:'push', slowactivity:'push',
  flow:'panR', interest:'panR', passon:'panR', homeloan:'panR',
  borrowers:'panR', twotypes:'panR', chain:'panR',
  demandsupply:'panDown', cooling:'panDown', prices:'panDown',
  spending:'panDown', money:'panDown', demandpull:'panDown',
  fuel:'follow', costup:'pushPan', rbiaction:'pushPan', cools:'pushPan',
  balance:'pull', ending:'pull', objective:'pull', stability:'pull',
  growth:'pull', gradual:'pull', pressure:'pull',
};
const cameraFor = (visual, t, dur) => {
  const move = CAMERA_MOVES[visual] || 'push';
  const D = Math.max(1.2, Math.min(dur || 4, 5));
  const io = {easing: Easing.inOut(Easing.cubic), ...clamp};
  const out = {easing: Easing.out(Easing.cubic), ...clamp};
  switch (move) {
    case 'pull': return {x:0, y:interpolate(t,[0,D],[14,-6],out), scale:interpolate(t,[0,D],[1.09,1.015],out)};
    case 'panR': return {x:interpolate(t,[0,Math.min(D,2.2)],[26,-26],io), y:0, scale:1.055};
    case 'panDown': return {x:0, y:interpolate(t,[0,Math.min(D,2.6)],[28,-28],io), scale:1.055};
    case 'follow': return {x:interpolate(t,[0,D],[34,-34],io), y:0, scale:1.06};
    case 'pushPan': return {x:interpolate(t,[0,D],[18,-18],io), y:interpolate(t,[0,D],[8,-10],out), scale:interpolate(t,[0,D],[1.02,1.085],out)};
    default: return {x:0, y:interpolate(t,[0,D],[10,-14],out), scale:interpolate(t,[0,D],[1.015,1.09],out)};
  }
};

const Scene = ({scene, manifest, index, camera = false, durSec = 4}) => {
  const t = useT();
  const [, chapter, before, key, after, visual, keyColor] = scene;
  const chapterNum = Number(chapter);
  const fadeIn = interpolate(t, [0, 0.35], [0, 1], clamp);
  const slide = interpolate(t, [0, 0.5], [60, 0], clamp);
  const cam = camera ? cameraFor(visual, t, durSec) : {x: 0, y: 0, scale: 1};
  return (
    <AbsoluteFill style={{
      backgroundColor: '#0b1226',
      backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.16) 3px, transparent 3.5px)',
      backgroundSize: '46px 46px', backgroundPosition: `${cam.x * 0.35}px ${cam.y * 0.35}px`,
      fontFamily: 'Arial, Helvetica, sans-serif', opacity: fadeIn,
    }}>
      {/* Numbered chapter + progress (Coke vs Pepsi) */}
      <div style={{position: 'absolute', top: 64, left: 64, right: 64, transform: `translate(${cam.x * 0.5}px, ${cam.y * 0.5}px)`}}>
        <div style={{display: 'flex', gap: 12}}>
          {CHAPTERS.map((c, i) => (
            <div key={c} style={{
              flex: 1, height: 10, borderRadius: 6,
              background: i < chapterNum ? BLUE : 'rgba(255,255,255,0.22)',
            }} />
          ))}
        </div>
        <div style={{marginTop: 26, color: '#fff', fontSize: 34, fontWeight: 800, letterSpacing: 3}}>
          {String(chapterNum).padStart(2, '0')} · {CHAPTERS[chapterNum - 1]}
        </div>
      </div>
      {/* Centred light infographic card (Angel One + SaaS) */}
      <div style={{
        position: 'absolute', left: 54, right: 54, top: 250, bottom: 190,
        background: '#f7f9ff', borderRadius: 44, padding: '56px 44px', boxSizing: 'border-box',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        boxShadow: '0 40px 90px rgba(0,0,0,0.45)', transform: `translate(${cam.x}px, ${slide + cam.y}px) scale(${cam.scale})`,
      }}>
        <div style={{textAlign: 'center', lineHeight: 1.08}}>
          <span style={{fontSize: 66, fontWeight: 900, color: INK}}>{before} </span>
          <span style={{fontSize: 78, fontWeight: 900, color: keyColor}}>{key}</span>
          {after ? <div style={{fontSize: 52, fontWeight: 900, color: INK, marginTop: 8}}>{after}</div> : null}
        </div>
        <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%'}}>
          <div style={{transform: 'scale(1.14)'}}>
            <Visual kind={visual} manifest={manifest} />
          </div>
        </div>
      </div>
      <div style={{
        position: 'absolute', bottom: 72, left: 0, right: 0, textAlign: 'center',
        color: 'rgba(255,255,255,0.55)', fontSize: 28, fontWeight: 700, letterSpacing: 4, transform: `translate(${cam.x * 0.5}px, ${cam.y * 0.5}px)`,
      }}>RBI · REPO RATE · {index + 1}/{SCENES.length}</div>
    </AbsoluteFill>
  );
};

export const RbiRepoRateBase = ({camera = false}) => {
  const manifest = useManifest();
  const audio = manifest && manifest.audio;
  return (
    <AbsoluteFill style={{backgroundColor: '#0b1226'}}>
      {audio ? <Audio src={staticFile(`rbi-repo-rate/${audio}`)} /> : null}
      {SCENES.map((scene, i) => {
        const start = Math.round(scene[0] * FPS);
        const end = i + 1 < SCENES.length ? Math.round(SCENES[i + 1][0] * FPS) : DURATION_IN_FRAMES;
        return (
          <Sequence key={i} from={start} durationInFrames={Math.max(1, end - start)}>
            <Scene scene={scene} manifest={manifest} index={i} camera={camera} durSec={(end - start) / FPS} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

export const RbiRepoRate = () => <RbiRepoRateBase camera={false} />;
