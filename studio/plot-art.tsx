import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "raea";
import { Plot } from "./studies";

function Study() {
  return <AbsoluteFill><Plot f={useCurrentFrame()} /></AbsoluteFill>;
}

registerRoot(() => (
  <Composition id="plot-art" width={800} height={520} fps={24} durationInFrames={78} component={Study} />
));
