import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "raea";
import { Blocks } from "./studies";

function Study() {
  return <AbsoluteFill><Blocks f={useCurrentFrame()} /></AbsoluteFill>;
}

registerRoot(() => (
  <Composition id="world-art" width={800} height={520} fps={24} durationInFrames={78} component={Study} />
));
