import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "raea";
import { Fish } from "./studies";

function Opening() {
  const f = useCurrentFrame();
  const progress = Math.min(1, Math.max(0, (f - 45) / 25));
  const slide = 1 - Math.pow(1 - progress, 3);
  return <AbsoluteFill style={{ background: "#a73522" }}>
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${-94 * slide}px)` }}>
      <Fish f={f} />
    </div>
    <div style={{ position: "absolute", top: 520 - slide * 198, left: 0, right: 0, height: 198, background: "#eee6d5", color: "#26211b", padding: "19px 46px" }}>
      <div style={{ fontFamily: "serif", fontSize: 71, lineHeight: .98, letterSpacing: "-.055em" }}>BoggersTheFish</div>
      <div style={{ fontFamily: "monospace", fontSize: 17, marginTop: 9, letterSpacing: ".09em", opacity: Math.max(0, (progress - .7) / .3) }}>BEN MICHALEK</div>
    </div>
  </AbsoluteFill>;
}

registerRoot(() => (
  <Composition id="opening" width={800} height={520} fps={24} durationInFrames={115} component={Opening} />
));
