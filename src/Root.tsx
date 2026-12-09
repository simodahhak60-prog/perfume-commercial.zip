import React from 'react';
import {Composition} from 'remotion';
import {DarkLuxuryPerfumeFilm} from './PerfumeFilm';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="DarkLuxuryPerfumeFilm"
    component={DarkLuxuryPerfumeFilm}
    durationInFrames={1800}
    fps={30}
    width={1080}
    height={1920}
  />
);
