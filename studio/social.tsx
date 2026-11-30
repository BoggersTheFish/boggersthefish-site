import { AbsoluteFill, Composition, registerRoot } from "raea";
import { Fish } from "./studies";

function Title() {
  return <AbsoluteFill style={{ background: "#eee6d5", color: "#26211b" }}>
    <div style={{ position: "absolute", top: 46, left: 47, right: 47, borderTop: "2px solid #26211b" }} />
    <div style={{ position: "absolute", top: 73, left: 47, right: 47, fontFamily: "monospace", fontSize: 23 }}>BEN MICHALEK / BOGGERSTHEFISH</div>
    <div style={{ position: "absolute", top: 188, left: 47, fontFamily: "serif", fontSize: 93, lineHeight: .92, letterSpacing: "-.07em" }}>
      Things I<br />make.
    </div>
    <div style={{ position: "absolute", left: 485, right: 47, top: 122, bottom: 74, background: "#a73522" }}><Fish f={72} /></div>
    <div style={{ position: "absolute", bottom: 51, left: 50, fontFamily: "sans-serif", fontSize: 20 }}>Software, worlds &amp; research</div>
  </AbsoluteFill>;
}

registerRoot(() => (
  <Composition id="social" width={1200} height={630} fps={24} durationInFrames={1} component={Title} />
));
