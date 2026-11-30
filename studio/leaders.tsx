import { Composition, registerRoot } from "raea";
import { Board, studies } from "./studies";

function Study() {
  return <Board study={studies[4]} />;
}

registerRoot(() => (
  <Composition id="leaders" width={1240} height={620} fps={24} durationInFrames={78} component={Study} />
));
