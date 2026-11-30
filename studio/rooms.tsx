import { Composition, registerRoot } from "raea";
import { Board, studies } from "./studies";

function Study() {
  return <Board study={studies[1]} />;
}

registerRoot(() => (
  <Composition id="rooms" width={1240} height={620} fps={24} durationInFrames={78} component={Study} />
));
