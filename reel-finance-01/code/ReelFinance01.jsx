import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {SCENES} from './scenes';
import audioFile from '../source/audio/APL - TATA.wav';

const FONT = 'Arial, Helvetica, sans-serif';
const YELLOW = '#facc15';

// Highlight money / percent / key terms inside captions.
const HIGHLIGHT =
  /(₹[\d,]+(?:\.\d+)?(?:\s*crores?)?|\d+(?:\.\d+)?%|December 1|SEBI|three)/g;
const IS_HIGHLIGHT =
  /^(₹[\d,]+(?:\.\d+)?(?:\s*crores?)?|\d+(?:\.\d+)?%|December 1|SEBI|three)$/;

const CaptionText = ({text}) => {
  const parts = text.split(HIGHLIGHT);
  return (
    <>
      {parts.map((part, i) =>
        IS_HIGHLIGHT.test(part) ? (
          <span key={i} style={{color: YELLOW}}>
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
};

const SceneVisual = ({scene, index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const duration = Math.max(1, Math.round((scene.end - scene.start) * fps));
  const progress = Math.min(1, frame / duration);

  // Slow zoom + gentle pan (direction alternates per scene).
  const scale = interpolate(progress, [0, 1], [1.12, 1.22]);
  const panX = interpolate(
    progress,
    [0, 1],
    index % 2 === 0 ? [-24, 24] : [24, -24],
  );
  const fadeIn = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const enter = spring({frame, fps, config: {damping: 15, stiffness: 140}});
  const headlineScale = interpolate(enter, [0, 1], [0.82, 1]);
  const headlineY = interpolate(enter, [0, 1], [50, 0]);

  return (
    <AbsoluteFill style={{opacity: fadeIn, fontFamily: FONT}}>
      <Img
        src={scene.photoUrl}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale}) translateX(${panX}px)`,
        }}
      />
      {/* Dark gradients so headline (top) and captions (bottom) stay readable */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(2,6,23,0.82) 0%, rgba(2,6,23,0.45) 26%, rgba(2,6,23,0.05) 45%, rgba(2,6,23,0.15) 62%, rgba(2,6,23,0.88) 100%)',
        }}
      />

      {/* Kicker + headline, below the Instagram top safe zone (~250px) */}
      <div
        style={{
          position: 'absolute',
          top: 292,
          left: 64,
          right: 64,
          textAlign: 'center',
          transform: `scale(${headlineScale}) translateY(${headlineY}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            color: '#0f172a',
            backgroundColor: YELLOW,
            borderRadius: 999,
            padding: '10px 34px',
            fontSize: 38,
            fontWeight: 800,
            letterSpacing: 5,
            marginBottom: 34,
          }}
        >
          {scene.kicker}
        </div>
        <div
          style={{
            color: '#ffffff',
            fontSize: scene.headline.length > 24 ? 88 : 104,
            fontWeight: 900,
            lineHeight: 1.08,
            whiteSpace: 'pre-line',
            textShadow: '0 6px 32px rgba(0,0,0,0.75)',
          }}
        >
          {scene.headline}
        </div>
      </div>

      {scene.credit ? (
        <div
          style={{
            position: 'absolute',
            bottom: 356,
            right: 40,
            color: 'rgba(255,255,255,0.75)',
            fontSize: 23,
            fontWeight: 600,
            textShadow: '0 2px 10px rgba(0,0,0,0.9)',
          }}
        >
          {scene.credit}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Captions = ({captionMode}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const time = frame / fps;

  let active = null;
  for (const scene of SCENES) {
    for (const cue of scene.cues) {
      if (time >= cue.start && time < cue.end) {
        active = cue;
      }
    }
  }
  if (!active) return null;
  if (captionMode === 'main' && !active.main) return null;

  const text =
    captionMode === 'main' && active.mainText ? active.mainText : active.text;
  const cueFrame = frame - Math.round(active.start * fps);
  const opacity = interpolate(cueFrame, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(cueFrame, [0, 6], [26, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        // Above the Instagram bottom safe zone (~350px for caption/UI).
        bottom: 396,
        left: 56,
        right: 56,
        textAlign: 'center',
        opacity,
        transform: `translateY(${translateY}px)`,
        fontFamily: FONT,
      }}
    >
      <span
        style={{
          backgroundColor: 'rgba(2,6,23,0.78)',
          color: '#ffffff',
          fontSize: 57,
          fontWeight: 800,
          lineHeight: 1.32,
          padding: '16px 30px',
          borderRadius: 22,
          boxDecorationBreak: 'clone',
          WebkitBoxDecorationBreak: 'clone',
        }}
      >
        <CaptionText text={text} />
      </span>
    </div>
  );
};

export const ReelFinance01 = ({captionMode = 'full'}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const progress = frame / durationInFrames;

  return (
    <AbsoluteFill style={{backgroundColor: '#020617'}}>
      <Audio src={audioFile} />
      {SCENES.map((scene, index) => {
        const from = Math.round(scene.start * fps);
        const durationInFramesScene = Math.max(
          1,
          Math.round(scene.end * fps) - from,
        );
        return (
          <Sequence
            key={scene.photo}
            from={from}
            durationInFrames={durationInFramesScene}
          >
            <SceneVisual scene={scene} index={index} />
          </Sequence>
        );
      })}

      <Captions captionMode={captionMode} />

      {/* Progress bar just below the top safe zone */}
      <div
        style={{
          position: 'absolute',
          top: 256,
          left: 0,
          height: 9,
          width: `${progress * 100}%`,
          backgroundColor: YELLOW,
        }}
      />
    </AbsoluteFill>
  );
};

export const ReelFinance01FullCaptions = () => (
  <ReelFinance01 captionMode="full" />
);

export const ReelFinance01MainCaptions = () => (
  <ReelFinance01 captionMode="main" />
);
