import React from 'react';
import { Composition } from 'remotion';
import './engine/fonts';
import { STUDIO } from './studio.config';
import { EPISODES } from './episodes';
import { CastSheet } from './CastSheet';
import { HeroOptions } from './HeroOptions';
import { SetCheck } from './SetCheck';
import { PauseThumb } from './PauseThumb';
import { PetThumb } from './PetThumb';
import { GumLongThumb } from './episodes/gum-long/thumb';
import { ToonSheet } from './ToonSheet';
import { MythSheet } from './MythSheet';
import { RuSheet } from './RuSheet';
import { MechSheet } from './MechSheet';
import { SceneSheet } from './SceneSheet';
import { LiveCover } from './LiveCover';
import { RigTest } from './episodes/rig-test/RigTest';
import { ChannelBanner as SaltBanner, ChannelLogo as SaltLogo } from './episodes/channel-art/ChannelArt';
import { ChannelLogo, ChannelBanner } from './Channel';

// Every episode gets two compositions: <Id> (the film) and <Id>Board (one frame per shot, at its key frame, for the
// storyboard). Cast renders the cast sheet.
//   npx remotion studio src/index.ts --port 3430

export const Root: React.FC = () => {
  const common = { width: STUDIO.width, height: STUDIO.height, fps: STUDIO.fps };
  return (
    <>
      {EPISODES.map((e) => (
        <React.Fragment key={e.id}>
          <Composition id={e.id} component={e.Main} durationInFrames={Math.max(1, e.total)} {...common} />
          <Composition id={`${e.id}Board`} component={e.Board} durationInFrames={Math.max(1, e.shotCount)} {...common} />
          {e.Vertical ? <Composition id={`${e.id}Vertical`} component={e.Vertical} durationInFrames={Math.max(1, e.total)} fps={STUDIO.fps} width={1080} height={1920} /> : null}
        </React.Fragment>
      ))}
      <Composition id="Cast" component={CastSheet} durationInFrames={1} {...common} />
      <Composition id="HeroOptions" component={HeroOptions} durationInFrames={1} {...common} />
      <Composition id="PauseThumbA" component={PauseThumb} durationInFrames={1} {...common} defaultProps={{ variant: 'A' as const }} />
      <Composition id="PauseThumbB" component={PauseThumb} durationInFrames={1} {...common} defaultProps={{ variant: 'B' as const }} />
      <Composition id="ChannelLogo" component={ChannelLogo} durationInFrames={1} fps={STUDIO.fps} width={800} height={800} />
      <Composition id="ChannelBanner" component={ChannelBanner} durationInFrames={1} fps={STUDIO.fps} width={2560} height={1440} />
      <Composition id="PetThumb" component={PetThumb} durationInFrames={1} {...common} />
      <Composition id="GumLongThumb" component={GumLongThumb} durationInFrames={1} {...common} />
      <Composition id="MythSheet" component={MythSheet} durationInFrames={1} {...common} defaultProps={{ page: 'a' as const }} />
      <Composition id="SceneSheet" component={SceneSheet} durationInFrames={1} fps={STUDIO.fps} width={1080} height={1920} defaultProps={{ page: 'a' as const }} />
      <Composition id="MechSheet" component={MechSheet} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ page: 'a' as const }} />
      <Composition id="RuSheet" component={RuSheet} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ page: 'a' as const }} />
      <Composition id="ToonSheet" component={ToonSheet} durationInFrames={1} {...common} defaultProps={{ page: 'scene' as const }} />
      <Composition id="LiveCover" component={LiveCover} durationInFrames={180} fps={30} width={1080} height={1920} />
      <Composition id="SaltBanner" component={SaltBanner} durationInFrames={1} fps={30} width={2560} height={1440} defaultProps={{ guides: false }} />
      <Composition id="SaltLogo" component={SaltLogo} durationInFrames={1} fps={30} width={1024} height={1024} defaultProps={{ text: true, ring: false }} />
      <Composition id="RigTest" component={RigTest} durationInFrames={390} fps={30} width={1080} height={1920} />
      <Composition id="SetCheck" component={SetCheck} durationInFrames={1} {...common} defaultProps={{ kind: 'street' as const }} />
    </>
  );
};
