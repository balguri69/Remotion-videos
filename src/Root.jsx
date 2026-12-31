import React from 'react';
import {Composition} from 'remotion';
import {TestReel} from './TestReel';
import {
  ReelFinance01FullCaptions,
  ReelFinance01MainCaptions,
} from '../reel-finance-01/code/ReelFinance01';
import {
  ReelFinance01VoxFullCaptions,
  ReelFinance01VoxMainCaptions,
} from '../reel-finance-01/code/ReelFinance01Vox';
import {DURATION_IN_FRAMES, FPS} from '../reel-finance-01/code/scenes';
import {Nifty50Reel, Nifty50ReelPseudo3D} from '../nifty-50/code/Nifty50';
import {Nifty50Reel2DRefStyle as Nifty50Reel2D} from '../nifty-50/code/Nifty50RefStyle';
import {DURATION_IN_FRAMES as NIFTY_DURATION, FPS as NIFTY_FPS} from '../nifty-50/code/scenes';
import {RbiRepoRate, DURATION_IN_FRAMES as RBI_DURATION, FPS as RBI_FPS} from '../rbi-repo-rate/code/RbiRepoRate';
import {RbiRepoRateCamera} from '../rbi-repo-rate/code/RbiRepoRateCamera';

export const Root = () => {
  return (
    <>
      <Composition
        id="TestReel"
        component={TestReel}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelFinance01FullCaptions"
        component={ReelFinance01FullCaptions}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelFinance01MainCaptions"
        component={ReelFinance01MainCaptions}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelFinance01VoxFullCaptions"
        component={ReelFinance01VoxFullCaptions}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelFinance01VoxMainCaptions"
        component={ReelFinance01VoxMainCaptions}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Nifty50Reel"
        component={Nifty50Reel}
        durationInFrames={NIFTY_DURATION}
        fps={NIFTY_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Nifty50Reel2D"
        component={Nifty50Reel2D}
        durationInFrames={NIFTY_DURATION}
        fps={NIFTY_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="RbiRepoRate"
        component={RbiRepoRate}
        durationInFrames={RBI_DURATION}
        fps={RBI_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="RbiRepoRateCamera"
        component={RbiRepoRateCamera}
        durationInFrames={RBI_DURATION}
        fps={RBI_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Nifty50ReelPseudo3D"
        component={Nifty50ReelPseudo3D}
        durationInFrames={NIFTY_DURATION}
        fps={NIFTY_FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
