// Nifty 50 reel — 2D merged reference style (2026-12-29).
// Merge: Jhunjhunwala/TradingGain cream sparse layout + Coke-vs-Pepsi
// chapter headers/progress segments, single-word captions, left-vs-right
// comparisons, counting numbers. Background: Vox dotted paper theme
// (borrowed from reel-finance-01 Vox, that video itself untouched).
// EXACT SYNC: scene boundaries + reveals timed to Whisper word-level
// timestamps of Mukesh's voiceover (see word-timings.json; faster-whisper
// small, chunked, English mode for Tenglish speech, script-corrected).
// Single-word captions show the current spoken word at ~78% height.
import React from 'react';
import {
  AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import {SCENES, FPS} from './scenes';
import WORDS from './word-timings.json';

// Scene start times from Whisper word timestamps (exact spoken phrases).
const STARTS = [0,10.2,17.0,27.0,34.56,43.76,51.0,60.0,69.38,76.02,86.62,105.4,120.0,138.8,148.34,164.28,169.34,175.92,185.28,195.1,201.73];
// Coke-vs-Pepsi style chapters: [firstScene, label]
const CHAPTERS = [[0,'01 · NIFTY ANTE ENTI?'],[3,'02 · WEIGHTAGE'],[5,'03 · SELECTION'],[9,'04 · SECTORS'],[12,'05 · TOP COMPANIES'],[15,'06 · INVEST CHEYALA?']];
const chapterOf = (idx) => { let c=0; CHAPTERS.forEach(([from],i)=>{ if(idx>=from) c=i; }); return c; };

const CREAM = '#F7F3EA'; // Vox paper
const INK = '#171717';
const GREY = '#6f6f68';
const BLUE = '#3B2FD6';
const GREEN = '#0A9B4D';
const RED = '#D92D20';
const OLIVE = '#6B7C2E';
const GOLD = '#C9A227';
const SANS = 'Inter, Helvetica Neue, Arial, sans-serif';
const SERIF = 'Georgia, Playfair Display, serif';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
// t = seconds since scene start
const fadeUp = (t, at = 0, dur = 0.6) => ({
  opacity: interpolate(t, [at, at + dur], [0, 1], clamp),
  transform: `translateY(${interpolate(t, [at, at + dur], [46, 0], clamp)}px)`,
  filter: `blur(${interpolate(t, [at, at + dur], [10, 0], clamp)}px)`,
});
const pop = (frame, fps, atSec) =>
  spring({frame: frame - atSec * fps, fps, config: {damping: 16, stiffness: 120, mass: 0.7}});
const countTo = (t, at, dur, target) =>
  interpolate(t, [at, at + dur], [0, target], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});

/* ---------- shared pieces (ONE card system) ---------- */
const Card = ({children, style, accent}) => (
  <div style={{
    background: '#fff', borderRadius: 28, boxShadow: '0 24px 60px rgba(23,23,23,0.10)',
    borderLeft: accent ? `14px solid ${accent}` : undefined, padding: 44, ...style,
  }}>{children}</div>
);
const DashedLabel = ({children, t, at = 0.1}) => (
  <div style={{
    display: 'inline-block', border: `3px dashed ${BLUE}`, borderRadius: 14,
    padding: '10px 22px', fontFamily: SANS, fontWeight: 700, fontSize: 34,
    letterSpacing: 3, color: BLUE, textTransform: 'uppercase', ...fadeUp(t, at),
  }}>{children}</div>
);
const Italic = ({children, size = 58, color = GREY, t, at = 0.15}) => (
  <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: size, color, ...fadeUp(t, at)}}>{children}</div>
);
const Huge = ({children, size = 150, color = INK, t, at = 0.3}) => (
  <div style={{
    fontFamily: SANS, fontWeight: 900, fontSize: size, lineHeight: 1.02,
    letterSpacing: -2, color, textTransform: 'uppercase', ...fadeUp(t, at),
  }}>{children}</div>
);
const LogoCircle = ({src, size = 190, ring = BLUE, style}) => (
  <div style={{
    width: size, height: size, borderRadius: '50%', background: '#fff',
    border: `5px dashed ${ring}`, display: 'flex', alignItems: 'center',
    justifyContent: 'center', overflow: 'hidden', flexShrink: 0, ...style,
  }}>
    <Img src={staticFile(`nifty-50/img/${src}`)} style={{width: '82%', height: '82%', objectFit: 'contain'}} />
  </div>
);
const PhotoCard = ({src, width = 800, height = 470, t, at = 0.5}) => (
  <Card style={{width, padding: 18, ...fadeUp(t, at)}}>
    <Img src={staticFile(`nifty-50/img/${src}`)}
      style={{width: '100%', height, objectFit: 'cover', borderRadius: 16, display: 'block'}} />
  </Card>
);
const Arrow = ({dir = 'up', color = GREEN, size = 90, bounce = 0}) => (
  <div style={{
    fontSize: size, lineHeight: 1, color, fontWeight: 900, fontFamily: SANS,
    transform: `translateY(${bounce}px)`,
  }}>{dir === 'up' ? '▲' : '▼'}</div>
);
const Cross = ({size = 150, t, at = 1}) => (
  <div style={{
    fontSize: size, lineHeight: 1, color: RED, fontWeight: 900, fontFamily: SANS,
    opacity: interpolate(t, [at, at + 0.25], [0, 1], clamp),
    transform: `scale(${interpolate(t, [at, at + 0.35], [1.8, 1], clamp)}) rotate(-8deg)`,
  }}>✕</div>
);

/* 100-dot grid: fills `filled` dots (can be fractional progress) in colour */
const DotGrid = ({filled, color = GREEN, cols = 10, dot = 52, gap = 20, goldFrom = null}) => (
  <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${dot}px)`, gap}}>
    {Array.from({length: 100}).map((_, i) => {
      const on = i < filled;
      const c = on ? (goldFrom !== null && i >= goldFrom ? GOLD : color) : '#d9d7cc';
      return <div key={i} style={{
        width: dot, height: dot, borderRadius: '50%', background: c,
        transform: `scale(${on ? 1 : 0.82})`,
      }} />;
    })}
  </div>
);

/* simple code-drawn icons (emoji-style, flat SVG) */
const Icon = ({kind, size = 260, color = BLUE}) => {
  const s = {width: size, height: size};
  if (kind === 'gauge') return (
    <svg viewBox="0 0 200 200" style={s}>
      <path d="M25 155 A82 82 0 0 1 175 155" fill="none" stroke="#d9d7cc" strokeWidth="20" strokeLinecap="round" />
      <path d="M25 155 A82 82 0 0 1 140 88" fill="none" stroke={GREEN} strokeWidth="20" strokeLinecap="round" />
      <line x1="100" y1="150" x2="142" y2="98" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <circle cx="100" cy="150" r="14" fill={INK} />
    </svg>);
  if (kind === 'bank') return (
    <svg viewBox="0 0 200 200" style={s}>
      <path d="M100 22 L182 72 H18 Z" fill={color} />
      {[38, 78, 118, 152].map((x) => <rect key={x} x={x} y="86" width="18" height="66" rx="6" fill={color} opacity="0.75" />)}
      <rect x="14" y="162" width="172" height="16" rx="6" fill={INK} />
      <circle cx="100" cy="52" r="11" fill={CREAM} />
    </svg>);
  if (kind === 'calendar') return (
    <svg viewBox="0 0 200 200" style={s}>
      <rect x="22" y="34" width="156" height="146" rx="20" fill="#fff" stroke="#d9d7cc" strokeWidth="6" />
      <rect x="22" y="34" width="156" height="44" rx="20" fill={color} />
      {[58, 100, 142].map((x) => [104, 140].map((y) =>
        <circle key={`${x}-${y}`} cx={x} cy={y} r="11" fill={x === 100 && y === 104 ? GOLD : '#d9d7cc'} />))}
    </svg>);
  if (kind === 'cart') return (
    <svg viewBox="0 0 200 200" style={s}>
      <path d="M18 34 H44 L66 128 H162 L180 58 H52" fill="none" stroke={INK} strokeWidth="13" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="78" cy="162" r="15" fill={INK} /><circle cx="152" cy="162" r="15" fill={INK} />
      <path d="M84 66 L120 104 M120 66 L84 104" stroke={RED} strokeWidth="14" strokeLinecap="round" />
    </svg>);
  if (kind === 'basket') return (
    <svg viewBox="0 0 200 200" style={s}>
      <path d="M34 84 H166 L152 172 H48 Z" fill={color} />
      <path d="M66 84 L100 30 L134 84" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
      {[72, 100, 128].map((x) => <line key={x} x1={x} y1="102" x2={x - 4} y2="154" stroke={CREAM} strokeWidth="10" strokeLinecap="round" />)}
    </svg>);
  if (kind === 'phone') return (
    <svg viewBox="0 0 200 200" style={s}>
      <rect x="52" y="14" width="96" height="172" rx="22" fill={INK} />
      <rect x="64" y="34" width="72" height="118" rx="10" fill={CREAM} />
      <polyline points="72,128 94,100 108,112 130,72" fill="none" stroke={GREEN} strokeWidth="9" strokeLinecap="round" />
      <circle cx="100" cy="168" r="7" fill={CREAM} />
    </svg>);
  if (kind === 'bookmark') return (
    <svg viewBox="0 0 200 200" style={s}>
      <path d="M52 22 H148 V178 L100 138 L52 178 Z" fill={color} />
    </svg>);
  if (kind === 'coins') return (
    <svg viewBox="0 0 200 200" style={s}>
      {[150, 118, 86].map((y, i) => (
        <g key={y}><ellipse cx="100" cy={y} rx="72" ry="24" fill={i === 2 ? GOLD : '#dcb94a'} stroke="#a9851d" strokeWidth="5" /></g>
      ))}
      <text x="100" y="98" textAnchor="middle" fontSize="40" fontWeight="900" fill="#7a5c00" fontFamily={SANS}>₹</text>
    </svg>);
  if (kind === 'search') return (
    <svg viewBox="0 0 200 200" style={s}>
      <circle cx="86" cy="86" r="58" fill="rgba(59,47,214,0.08)" stroke={color} strokeWidth="15" />
      <line x1="130" y1="130" x2="178" y2="178" stroke={INK} strokeWidth="20" strokeLinecap="round" />
    </svg>);
  return null;
};

/* ---------- scenes (index = SCENES order, timings reused) ---------- */
const SECTORS = [
  {label: 'Financial Services', pct: 39.18, color: GREEN, at: 1.26},
  {label: 'Oil, Gas & Fuels', pct: 9.15, color: BLUE, at: 4.94},
  {label: 'IT', pct: 7.91, color: OLIVE, at: 8.42},
  {label: 'Automobiles', pct: 6.41, color: GOLD, at: 11.04},
  {label: 'FMCG', pct: 5.44, color: '#8a5cf6', at: 13.38},
  {label: 'Healthcare', pct: 4.52, color: '#e07b39', at: 16.44},
];
const TOP5 = [
  {name: 'HDFC Bank', logo: 'hdfc.png', pct: 11.09, at: 2.6},
  {name: 'ICICI Bank', logo: 'icici.png', pct: 9.99, at: 5.58},
  {name: 'Reliance', logo: 'reliance.png', pct: 7.65, at: 8.86},
  {name: 'Bharti Airtel', logo: 'airtel.png', pct: 5.40, at: 12.32},
  {name: 'Larsen & Toubro', logo: 'lt.avif', pct: 4.07, at: 15.46},
];

const SceneBody = ({index, t, frame, fps}) => {
  const wrap = {display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34, textAlign: 'center', width: '100%'};
  switch (index) {
    case 0: { // hook
      const correction = t >= 5.86; // word 'correction' 5.86s
      return (<div style={wrap}>
        <DashedLabel t={t}>Daily News</DashedLabel>
        <Italic t={t} at={0.2} size={64}>Nifty 50</Italic>
        <Huge t={t} at={0.35} size={158}>Ante Enti?</Huge>
        <PhotoCard src="nifty-index.jpg" t={t} at={0.7} height={400} />
        <div style={{
          fontFamily: SANS, fontWeight: 900, fontSize: 64, color: '#fff', borderRadius: 999,
          padding: '18px 48px', background: correction ? RED : GREEN, ...fadeUp(t, 2.76),
        }}>{correction ? '▼ CORRECTION' : '▲ 200 POINTS'}</div>
      </div>);
    }
    case 1:
      return (<div style={wrap}>
        <Italic t={t}>India market ki</Italic>
        <Huge t={t} at={0.3} size={140} color={BLUE}>Benchmark</Huge>
        <div style={{...fadeUp(t, 0.8), transform: `rotate(${interpolate(t, [0.8, 3], [-4, 0], clamp)}deg)`}}>
          <Icon kind="gauge" size={430} />
        </div>
        <Italic t={t} at={2.2} size={52}>market ela undho chepthundi</Italic>
      </div>);
    case 2: {
      const n = Math.round(countTo(t, 0.6, 2.4, 50));
      return (<div style={wrap}>
        <DashedLabel t={t}>NSE Listed</DashedLabel>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 300, lineHeight: 1, color: BLUE, ...fadeUp(t, 0.3)}}>{n}</div>
        <Huge t={t} at={0.7} size={104}>Major Companies</Huge>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 44px)', gap: 16, ...fadeUp(t, 1.2)}}>
          {Array.from({length: 50}).map((_, i) => (
            <div key={i} style={{width: 44, height: 44, borderRadius: '50%', background: i < n ? GREEN : '#d9d7cc'}} />
          ))}
        </div>
      </div>);
    }
    case 3:
      return (<div style={wrap}>
        <Italic t={t}>Nifty perigite…</Italic>
        <Huge t={t} at={0.3} size={132}>All 50 Up?</Huge>
        <div style={{display: 'flex', gap: 26, ...fadeUp(t, 0.8)}}>
          {['up', 'down', 'up', 'down', 'up'].map((d, i) => (
            <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
              <Arrow dir={d} color={d === 'up' ? GREEN : RED} size={84}
                bounce={Math.sin((t + i * 0.4) * 3) * 10} />
              <div style={{width: 92, height: 92, borderRadius: '50%', background: '#fff', boxShadow: '0 14px 34px rgba(0,0,0,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46}}>🏢</div>
            </div>
          ))}
        </div>
        <Cross t={t} at={2.4} />
        <Italic t={t} at={2.8} size={56} color={RED}>anni perigayi ani kaadu</Italic>
      </div>);
    case 4:
      return (<div style={wrap}>
        <Huge t={t} size={138} color={BLUE}>Weightage</Huge>
        <Italic t={t} at={0.4}>matters</Italic>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 54, ...fadeUp(t, 0.8)}}>
          <div style={{textAlign: 'center', opacity: 0.55}}>
            <Arrow dir="down" color={RED} size={64} bounce={Math.sin(t * 3) * 8} />
            <div style={{fontSize: 84}}>🏢</div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: GREY}}>small</div>
          </div>
          <div style={{textAlign: 'center'}}>
            <Arrow dir="up" size={96} bounce={-Math.abs(Math.sin(t * 2.4)) * 22} />
            <LogoCircle src="hdfc.png" size={250} ring={GREEN} />
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, marginTop: 14}}>HDFC</div>
          </div>
          <div style={{textAlign: 'center'}}>
            <Arrow dir="up" size={96} bounce={-Math.abs(Math.sin(t * 2.4 + 1)) * 22} />
            <LogoCircle src="reliance.png" size={250} ring={GREEN} />
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, marginTop: 14}}>Reliance</div>
          </div>
        </div>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 66, color: GREEN, ...fadeUp(t, 4.94)}}>NIFTY ▲</div>
      </div>);
    case 5:
      return (<div style={wrap}>
        <Italic t={t}>price perigite…</Italic>
        <Huge t={t} at={0.3} size={126}>Auto Entry?</Huge>
        <Card accent={RED} style={{width: 760, ...fadeUp(t, 0.8)}}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <span style={{fontSize: 110}}>📈</span>
            <Cross t={t} at={1.8} size={130} />
            <span style={{fontSize: 110}}>🚪</span>
          </div>
        </Card>
        <Italic t={t} at={2.4} size={56} color={RED}>automatic ga enter avvaledu</Italic>
      </div>);
    case 6: {
      const rows = ['Eligibility conditions', 'Selection', 'Review · 6 months'];
      return (<div style={wrap}>
        <Huge t={t} size={132} color={BLUE}>Conditions</Huge>
        <Italic t={t} at={0.35}>untayi</Italic>
        <Card style={{width: 800, textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 40}}>
          {rows.map((r, i) => (
            <div key={r} style={{display: 'flex', alignItems: 'center', gap: 30, ...fadeUp(t, [0.96, 3.3, 5.36][i])}}>
              <span style={{width: 76, height: 76, borderRadius: '50%', background: GREEN, color: '#fff', fontSize: 46, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS}}>✓</span>
              <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 56}}>{r}</span>
            </div>
          ))}
        </Card>
      </div>);
    }
    case 7:
      return (<div style={wrap}>
        <div style={{display: 'flex', gap: 40, alignItems: 'center'}}>
          <Card accent={RED} style={{width: 360, opacity: interpolate(t, [4.34, 6], [1, 0.45], clamp), transform: `translateX(${interpolate(t, [4.34, 6], [0, -70], clamp)}px)`, ...fadeUp(t, 0.2)}}>
            <div style={{fontSize: 96}}>🏢</div>
            <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 52, color: RED}}>REMOVE</div>
          </Card>
          <div style={{fontSize: 90, color: GREY, fontWeight: 900, fontFamily: SANS}}>⇄</div>
          <Card accent={GREEN} style={{width: 360, transform: `translateX(${interpolate(t, [8.68, 9.6], [90, 0], clamp)}px)`, opacity: interpolate(t, [8.68, 9.2], [0, 1], clamp)}}>
            <div style={{fontSize: 96}}>🏢</div>
            <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 52, color: GREEN}}>ENTER</div>
          </Card>
        </div>
        <div style={{display: 'flex', gap: 22, ...fadeUp(t, 1.34)}}>
          {['Performance', 'Liquidity', 'Eligibility'].map((x) => (
            <span key={x} style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, background: '#fff', borderRadius: 999, padding: '14px 30px', boxShadow: '0 12px 30px rgba(0,0,0,0.08)'}}>{x}</span>
          ))}
        </div>
      </div>);
    case 8:
      return (<div style={wrap}>
        <div style={fadeUp(t, 0.2)}><Icon kind="calendar" size={340} color={OLIVE} /></div>
        <Huge t={t} at={0.5} size={124}>Not Permanent</Huge>
        <Italic t={t} at={0.9} size={58}>list kaadu · companies change avuthayi</Italic>
      </div>);
    case 9:
      return (<div style={wrap}>
        <DashedLabel t={t}>Data · 30 Nov 2026</DashedLabel>
        <div style={fadeUp(t, 0.5)}><Icon kind="bank" size={380} color={GREEN} /></div>
        <Italic t={t} at={0.8}>sector lo biggest</Italic>
        <Huge t={t} at={1.0} size={128} color={GREEN}>Financial</Huge>
        <Huge t={t} at={1.25} size={128}>Services</Huge>
      </div>);
    case 10: {
      // dot-grid sector fill, sequential
      let cum = 0; let current = SECTORS[0]; let filled = 0;
      const bounds = [];
      SECTORS.forEach((s, i) => {
        const endAt = i + 1 < SECTORS.length ? SECTORS[i + 1].at : s.at + 1.4;
        const p = interpolate(t, [s.at, Math.min(endAt, s.at + 1.6)], [0, s.pct], clamp);
        bounds.push({from: cum, to: cum + s.pct, color: s.color});
        if (t >= s.at) current = s;
        filled += p; cum += s.pct;
      });
      const shownPct = Math.min(filled, 72.71);
      return (<div style={wrap}>
        <Huge t={t} size={96}>Sector Weightage</Huge>
        <Card style={{padding: 40}}>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 54px)', gap: 18}}>
            {Array.from({length: 100}).map((_, i) => {
              const seg = bounds.find((b) => i >= Math.floor(b.from) && i < Math.ceil(b.to));
              const on = i < filled;
              return <div key={i} style={{width: 54, height: 54, borderRadius: '50%', background: on && seg ? seg.color : '#d9d7cc', transform: `scale(${on ? 1 : 0.82})`}} />;
            })}
          </div>
        </Card>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 84, color: current.color}}>
          {current.label} · {current.pct.toFixed(2)}%
        </div>
        <Italic t={t} at={0.4} size={48}>100 dots = 100% · {shownPct.toFixed(1)}% shown</Italic>
      </div>);
    }
    case 11: {
      const pct = countTo(t, 0.96, 5.2, 39.18); // fills to '39%' word at 6.1s rel
      return (<div style={wrap}>
        <Italic t={t}>okka sector eh</Italic>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 210, lineHeight: 1, color: GREEN, ...fadeUp(t, 0.3)}}>
          {pct.toFixed(2)}%
        </div>
        <Card style={{padding: 36}}><DotGrid filled={pct} color={GREEN} dot={50} gap={17} goldFrom={35} /></Card>
        <Italic t={t} at={3} size={52}>banking move = Nifty move</Italic>
      </div>);
    }
    case 12:
      return (<div style={wrap}>
        <Huge t={t} size={110}>Top 5 <span style={{color: BLUE}}>Companies</span></Huge>
        <div style={{display: 'flex', flexDirection: 'column', gap: 26, width: 860}}>
          {TOP5.map((c) => {
            const p = countTo(t, c.at, 1.2, c.pct);
            return (
              <Card key={c.name} style={{padding: '24px 34px', display: 'flex', alignItems: 'center', gap: 30, opacity: interpolate(t, [c.at, c.at + 0.4], [0.25, 1], clamp)}}>
                <LogoCircle src={c.logo} size={118} ring={BLUE} />
                <div style={{flex: 1, textAlign: 'left'}}>
                  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46}}>{c.name}</div>
                  <div style={{height: 22, borderRadius: 999, background: '#e7e5da', marginTop: 12}}>
                    <div style={{height: '100%', borderRadius: 999, background: GREEN, width: `${(p / 11.09) * 100}%`}} />
                  </div>
                </div>
                <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 58, color: BLUE, minWidth: 190, textAlign: 'right'}}>{p.toFixed(2)}%</div>
              </Card>
            );
          })}
        </div>
      </div>);
    case 13: {
      const pct = countTo(t, 3.4, 2.4, 28.73); // lands on '29' word 5.82s rel
      return (<div style={wrap}>
        <Italic t={t}>top 3 kalipi</Italic>
        <div style={{display: 'flex', gap: 36, ...fadeUp(t, 0.5)}}>
          {['hdfc.png', 'icici.png', 'reliance.png'].map((s) => <LogoCircle key={s} src={s} size={232} ring={GOLD} />)}
        </div>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 196, lineHeight: 1, color: GOLD, ...fadeUp(t, 1.6)}}>
          ≈{Math.round(pct)}%
        </div>
        <Card style={{padding: 32}}><DotGrid filled={pct} color={GOLD} dot={46} gap={15} /></Card>
      </div>);
    }
    case 14:
      return (<div style={wrap}>
        <Italic t={t}>chart matrame</Italic>
        <Huge t={t} at={0.3} size={150} color={RED}>Kaadu</Huge>
        <div style={{position: 'relative', ...fadeUp(t, 0.8)}}>
          <PhotoCard src="companies-weighted.jpg" t={t} at={0.8} width={820} height={460} />
          <div style={{position: 'absolute', right: -30, top: -70, transform: `translateX(${Math.sin(t * 1.6) * 60}px)`}}>
            <Icon kind="search" size={210} />
          </div>
        </div>
        <div style={{display: 'flex', gap: 26, ...fadeUp(t, 2.4)}}>
          {['hdfc.png', 'icici.png', 'reliance.png'].map((s) => <LogoCircle key={s} src={s} size={150} ring={GREEN} />)}
        </div>
        <Italic t={t} at={2.8} size={52}>high-weightage companies chudandi</Italic>
      </div>);
    case 15:
      return (<div style={wrap}>
        <Italic t={t}>invest cheyyalante…</Italic>
        <Huge t={t} at={0.3} size={124}>Direct Ga</Huge>
        <Huge t={t} at={0.5} size={124} color={RED}>Konalem</Huge>
        <div style={fadeUp(t, 0.9)}><Icon kind="cart" size={400} /></div>
      </div>);
    case 16:
      return (<div style={wrap}>
        <div style={{display: 'flex', alignItems: 'center', gap: 36, ...fadeUp(t, 0.3)}}>
          <Card accent={BLUE} style={{width: 350}}><div style={{fontFamily: SANS, fontWeight: 900, fontSize: 72, color: BLUE}}>INDEX</div></Card>
          <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 150, color: RED}}>≠</div>
          <Card accent={GREY} style={{width: 350}}><div style={{fontFamily: SANS, fontWeight: 900, fontSize: 72}}>STOCK</div></Card>
        </div>
        <Italic t={t} at={1.6} size={58}>kaani two options unnayi</Italic>
        <div style={{display: 'flex', gap: 30, ...fadeUp(t, 2.6)}}>
          <span style={{fontFamily: SANS, fontWeight: 900, fontSize: 64, background: BLUE, color: '#fff', borderRadius: 999, padding: '16px 44px'}}>1</span>
          <span style={{fontFamily: SANS, fontWeight: 900, fontSize: 64, background: GREEN, color: '#fff', borderRadius: 999, padding: '16px 44px'}}>2</span>
        </div>
      </div>);
    case 17:
      return (<div style={wrap}>
        <DashedLabel t={t}>Option 01</DashedLabel>
        <Huge t={t} at={0.3} size={132} color={BLUE}>Index Funds</Huge>
        <PhotoCard src="index-funds.jpg" t={t} at={0.7} height={440} />
        <div style={{display: 'flex', alignItems: 'center', gap: 30, ...fadeUp(t, 2)}}>
          <Icon kind="basket" size={190} color={BLUE} />
          <Italic t={t} at={2} size={54}>Nifty composition follow</Italic>
        </div>
      </div>);
    case 18:
      return (<div style={wrap}>
        <DashedLabel t={t}>Option 02</DashedLabel>
        <Huge t={t} at={0.3} size={150} color={GREEN}>ETFs</Huge>
        <PhotoCard src="etf.jpg" t={t} at={0.7} height={440} />
        <div style={{display: 'flex', alignItems: 'center', gap: 30, ...fadeUp(t, 2)}}>
          <Icon kind="phone" size={190} />
          <Italic t={t} at={2} size={54}>shares laga buy · sell</Italic>
        </div>
      </div>);
    case 19:
      return (<div style={wrap}>
        <Italic t={t}>50 stocks konakunda</Italic>
        <Huge t={t} at={0.3} size={148} color={BLUE}>Exposure</Huge>
        <div style={{display: 'flex', flexDirection: 'column', gap: 26, width: 780}}>
          {[['01', 'Index Funds', BLUE], ['02', 'ETFs', GREEN]].map(([n, label, c], i) => (
            <Card key={n} accent={c} style={{display: 'flex', alignItems: 'center', gap: 34, padding: '30px 40px', ...fadeUp(t, 0.9 + i * 0.9)}}>
              <span style={{fontFamily: SANS, fontWeight: 900, fontSize: 58, color: c}}>{n}</span>
              <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 58}}>{label}</span>
            </Card>
          ))}
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, ...fadeUp(t, 3.2)}}>
          <Icon kind="bookmark" size={110} color={BLUE} />
          <span style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 56, color: GREY}}>save cheskondi</span>
        </div>
      </div>);
    default:
      return null;
  }
};

export const Nifty50Reel2DRefStyle = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const now = frame / fps;
  let idx = 0;
  STARTS.forEach((st, i) => { if (i < 20 && now >= st) idx = i; });
  const t = now - STARTS[idx];
  const sceneDur = STARTS[idx + 1] - STARTS[idx];
  const chapter = chapterOf(idx);
  const curWord = [...WORDS].reverse().find((w) => now >= w.start);
  const opacity = Math.min(
    interpolate(t, [0, 0.45], [0, 1], clamp),
    interpolate(t, [sceneDur - 0.45, sceneDur], [1, 0], clamp),
  );
  return (
    <AbsoluteFill style={{background: CREAM, fontFamily: SANS, color: INK, overflow: 'hidden'}}>
      {/* Vox dotted paper theme (every scene) + pale chart curve */}
      <AbsoluteFill style={{
        backgroundImage: 'radial-gradient(rgba(17,17,17,0.16) 3.2px, transparent 3.6px)',
        backgroundSize: '46px 46px',
      }} />
      <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
        <path d="M-60 1620 C 260 1500, 420 1180, 640 1020 S 980 560, 1160 300"
          fill="none" stroke="rgba(23,23,23,0.10)" strokeWidth="46" strokeLinecap="round" />
      </svg>
      {/* chapter header + progress segments (Coke-vs-Pepsi style) */}
      <div style={{position: 'absolute', top: 54, left: 64, right: 64, display: 'flex', justifyContent: 'space-between', fontSize: 38, fontWeight: 900, letterSpacing: 3}}>
        <span>{CHAPTERS[chapter][1]}</span><span style={{color: GREY}}>NIFTY 50</span>
      </div>
      <div style={{position: 'absolute', top: 124, left: 64, right: 64, display: 'flex', gap: 14}}>
        {CHAPTERS.map((_, i) => (
          <div key={i} style={{flex: 1, height: 10, borderRadius: 999, background: i <= chapter ? BLUE : 'rgba(23,23,23,0.14)'}} />
        ))}
      </div>
      {(idx === 9 || idx === 10 || idx === 12) && (
        <div style={{position: 'absolute', top: 168, left: 64, fontSize: 34, color: GREY, fontWeight: 700, letterSpacing: 1}}>
          Data as of 30 Nov 2026
        </div>
      )}
      {/* scene */}
      <div style={{
        position: 'absolute', top: 230, left: 70, right: 70, bottom: 400,
        display: 'flex', alignItems: 'center', justifyContent: 'center', opacity,
      }}>
        <SceneBody index={idx} t={t} frame={frame} fps={fps} />
      </div>
      {/* single-word caption, lower area ~78% (Coke-vs-Pepsi style) */}
      {curWord && (
        <div style={{position: 'absolute', top: 1555, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <span style={{
            fontFamily: SANS, fontWeight: 900, fontSize: 62, letterSpacing: 2, textTransform: 'uppercase',
            color: '#fff', background: INK, borderRadius: 18, padding: '12px 36px',
          }}>{curWord.word}</span>
        </div>
      )}
      {/* footer */}
      <div style={{position: 'absolute', bottom: 56, left: 0, right: 0, textAlign: 'center', fontSize: 32, color: GREY}}>
        Education only · Not financial advice
      </div>
      <Audio src={staticFile('nifty-50/audio.wav')} />
    </AbsoluteFill>
  );
};
