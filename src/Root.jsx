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
    </>
  );
};
