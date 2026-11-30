import { Composition, registerRoot } from "raea";
import { Board, studies } from "./studies";

function Study() {
  return <Board study={studies[3]} />;
}

registerRoot(() => (
  <Composition id="player-manual" width={1240} height={620} fps={24} durationInFrames={78} component={Study} />
));
