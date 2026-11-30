import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "raea";
import { Fish } from "./studies";

function Study() {
  return <AbsoluteFill><Fish f={useCurrentFrame()} /></AbsoluteFill>;
}

registerRoot(() => (
  <Composition id="fish-impression" width={800} height={520} fps={24} durationInFrames={78} component={Study} />
));
