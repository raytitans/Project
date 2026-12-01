import React from "react";
import { Composition } from "remotion";
import { Main } from "./Main";
import { StyleDemo } from "./StyleDemo";
import { AfpVideo, AFP_DURATION } from "./afp/AfpVideo";
import { AfpLedger, LEDGER_TOTAL } from "./afp2/AfpLedger";
import { AfpMono, MONO_TOTAL } from "./afp3/AfpMono";
import { AfpSandwich, SANDWICH_TOTAL } from "./afp4/AfpSandwich";

export const RemotionRoot: React.FC = () => {
  return (
    <>
    <Composition
      id="Main"
      component={Main}
      durationInFrames={90} // 3 detik @ 30fps
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="StyleDemo"
      component={StyleDemo}
      durationInFrames={376}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="AfpBundling"
      component={AfpVideo}
      durationInFrames={AFP_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="AfpLedger"
      component={AfpLedger}
      durationInFrames={LEDGER_TOTAL}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="AfpMono"
      component={AfpMono}
      durationInFrames={MONO_TOTAL}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="AfpSandwich"
      component={AfpSandwich}
      durationInFrames={SANDWICH_TOTAL}
      fps={30}
      width={1080}
      height={1920}
    />
    </>
  );
};
