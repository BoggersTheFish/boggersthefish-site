import { Composition, registerRoot } from "raea";
import { Board, studies } from "./studies";

function Study() {
  return <Board study={studies[2]} />;
}

registerRoot(() => (
  <Composition id="plotter-phone" width={390} height={690} fps={24} durationInFrames={78} component={Study} />
));
