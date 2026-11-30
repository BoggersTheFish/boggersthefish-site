// check: frames 16,48,84,111
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "raea";

function PrimeIntroduction() {
  const f = useCurrentFrame();
  const commit = f >= 79;
  const enter = Math.min(1, f / 19);
  const reaches = Math.max(0, Math.min(1, (f - 24) / 20));
  const record = commit ? Math.min(1, (f - 79) / 17) : 0;
  return <AbsoluteFill style={{ background: "#e2e9c9", color: "#1f332b" }}>
    <div style={{ position: "absolute", inset: 0 }}>
      <svg viewBox="0 0 800 520" width="100%" height="100%">
        {Array.from({length: 18}, (_, i) => <path key={i} d={`M${i*48} 0v520M0 ${i*48}h800`} stroke="#758570" opacity=".29" strokeWidth="1"/>)}
        <path d="M107 283H690M401 134V392" stroke="#556650" strokeWidth="1.4" strokeDasharray="4 5"/>
        <path d="m400 203 80 80-80 80-80-80Z" fill="#e2e9c9" stroke="#335246" strokeWidth="3"/>
        <rect x={112 + 208*reaches} y="254" width="58" height="58" fill="#a83525" opacity={commit ? 0 : enter}/>
        <circle cx={400 + 246*record} cy="283" r="29" opacity={commit ? 1 : 0} fill="#28513e"/>
        <circle cx="646" cy="283" r="39" stroke="#28513e" strokeWidth="2" fill="none" opacity={commit ? 1 : 0}/>
      </svg>
    </div>
    <div style={{ position: "absolute", left: 55, top: 68, fontFamily: "monospace", fontSize: 22, letterSpacing: ".08em" }}>PRIME / CONCEPT DIAGRAM</div>
    <div style={{ position: "absolute", left: 55, bottom: 61, fontFamily: "serif", fontSize: 53, lineHeight: 1 }}>
      {commit ? "Record the accepted change" : f >= 41 ? "Check the evidence" : "Propose a change"}
    </div>
  </AbsoluteFill>;
}

registerRoot(() => (
  <Composition id="prime-introduction" width={800} height={520} fps={24} durationInFrames={122} component={PrimeIntroduction} />
));
