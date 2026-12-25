import React from 'react';
import {Composition} from 'remotion';
import {TestReel} from './TestReel';

export const Root = () => {
  return (
    <Composition
      id="TestReel"
      component={TestReel}
      durationInFrames={180}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
