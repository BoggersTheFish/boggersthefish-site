import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "raea";
import { Room } from "./studies";

function Study() {
  return <AbsoluteFill><Room f={useCurrentFrame()} /></AbsoluteFill>;
}

registerRoot(() => (
  <Composition id="room-art" width={800} height={520} fps={24} durationInFrames={78} component={Study} />
));
