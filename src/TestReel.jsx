import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

// One scene per caption line. For a real video, each scene's timing
// (from / durationInFrames) is matched to the voiceover audio, and the
// caption text is the script line spoken in that scene.
const SCENES = [
  {from: 0, durationInFrames: 60, kicker: '01 - TEST', title: 'This is a\ntest reel', caption: 'This is a test reel.'},
  {from: 60, durationInFrames: 60, kicker: '02 - CODE', title: 'Made with\nRemotion code', caption: 'Made with Remotion code.'},
  {from: 120, durationInFrames: 60, kicker: '03 - RENDER', title: 'Pull. Render.\nPost.', caption: 'Pull. Render. Post.'},
];

const Scene = ({kicker, title, caption}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({frame, fps, config: {damping: 14, stiffness: 120}});
  const scale = interpolate(enter, [0, 1], [0.85, 1]);
  const translateY = interpolate(enter, [0, 1], [60, 0]);
  const captionOpacity = interpolate(frame, [8, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(160deg, #0f172a 0%, #1e293b 55%, #312e81 100%)',
        fontFamily: 'Arial, Helvetica, sans-serif',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 80,
      }}
    >
      <div
        style={{
          transform: `scale(${scale}) translateY(${translateY}px)`,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'inline-block',
            color: '#facc15',
            border: '3px solid #facc15',
            borderRadius: 999,
            padding: '14px 36px',
            fontSize: 40,
            fontWeight: 700,
            letterSpacing: 4,
            marginBottom: 56,
          }}
        >
          {kicker}
        </div>
        <div
          style={{
            color: '#ffffff',
            fontSize: 118,
            fontWeight: 900,
            lineHeight: 1.12,
            whiteSpace: 'pre-line',
          }}
        >
          {title}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 220,
          left: 70,
          right: 70,
          textAlign: 'center',
          opacity: captionOpacity,
        }}
      >
        <span
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.72)',
            color: '#ffffff',
            fontSize: 54,
            fontWeight: 700,
            lineHeight: 1.35,
            padding: '14px 28px',
            borderRadius: 18,
            boxDecorationBreak: 'clone',
            WebkitBoxDecorationBreak: 'clone',
          }}
        >
          {caption}
        </span>
      </div>
    </AbsoluteFill>
  );
};

export const TestReel = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progress = frame / durationInFrames;

  return (
    <AbsoluteFill style={{backgroundColor: '#0f172a'}}>
      {SCENES.map((scene) => (
        <Sequence
          key={scene.kicker}
          from={scene.from}
          durationInFrames={scene.durationInFrames}
        >
          <Scene {...scene} />
        </Sequence>
      ))}

      {/* Progress bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: 12,
          width: `${progress * 100}%`,
          backgroundColor: '#facc15',
        }}
      />
    </AbsoluteFill>
  );
};
