import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "raea";
import { fishOutline, fishLines, currents, harmonic } from "./geometry";

const sections = fishLines();
const out = (frame: number, start: number, end: number) => 1 - Math.pow(1 - Math.max(0, Math.min(1, (frame - start) / (end - start))), 3);
const rect = (left: number | string, top: number | string, size: number, family = "sans-serif") =>
  ({ position: "absolute" as const, left, top, fontFamily: family, fontSize: size, lineHeight: 1.05, margin: 0 });

export function Fish({ f }: { f: number }) {
  const water = currents(f * 0.015);
  const registered = out(f, 4, 54);
  return (
    <svg viewBox="0 0 800 520" width="100%" height="100%">
      <defs><clipPath id="fish-paper"><path d={fishOutline}/></clipPath></defs>
      <rect width="800" height="520" fill="#a73522"/>
      {water.map((d, i) => <path key={i} d={d} fill="none" stroke="#ff9858" opacity={i % 4 === 0 ? .68 : .42} strokeWidth={i % 4 === 0 ? 1.5 : .8}/>)}
      <g transform={`translate(${5 * (1 - registered)} ${17 * (1 - registered)})`}>
        <path d="M316 146 373 87 422 156M293 370l86 48-20-42" fill="#652521" stroke="#f3a671" strokeWidth="1.5"/>
        <path d={fishOutline} fill="#f3dfad" stroke="#662321" strokeWidth="3"/>
        <g clipPath="url(#fish-paper)">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M78 ${198+i*18}Q343 ${132+i*30} 596 ${248+i*4}L736 ${152+i*29}`} fill="none" stroke="#8a251f" strokeWidth="1.4"/>)}
          {sections.slice(0, Math.ceil(11 + registered * 64)).map((line, i) => <path key={i} {...line} stroke="#8a241b" strokeWidth={line.weight} fill="none"/>)}
          <path d="M112 268Q238 191 488 251T724 180M106 273Q343 332 562 268Q631 260 719 332" stroke="#a73522" strokeWidth="4" fill="none"/>
          <path d="M146 316Q198 292 223 223M177 329Q213 293 231 253M574 259l155-10" stroke="#79231c" strokeWidth="2" fill="none"/>
        </g>
        <circle cx="147" cy="242" r="14" fill="#8a241b" stroke="#f3dfad" strokeWidth="5"/>
        <circle cx="143" cy="238" r="3" fill="#f3dfad"/>
        <path d="M85 273l38 1" stroke="#8a241b" strokeWidth="3"/>
      </g>
      <g stroke="#f3dfad" strokeWidth="1.6" fill="none">
        <path d="M39 58h24M51 46v24M739 465h24M751 453v24M39 465h24M51 453v24M739 58h24M751 46v24"/>
        <circle cx="751" cy="58" r="10"/><circle cx="51" cy="465" r="10"/>
      </g>
    </svg>
  );
}

export function Room({ f }: { f: number }) {
  const shift = 34 * (1 - out(f, 0, 55));
  return <svg viewBox="0 0 800 520" width="100%" height="100%">
    <rect width="800" height="520" fill="#eee5bd"/>
    <path d="M0 0 255 131h360L800 0v520L615 362H255L0 520Z" fill="#d1bc8b"/>
    <path d="M0 520 255 362h360L800 520Z" fill="#b5a07e"/>
    <path d="M0 0 255 131h360L800 0Z" fill="#f5ebcd"/>
    <path d="M255 131h360v231H255Z" fill="#e9dbb0"/>
    <path d="M0 46v402l255-86V131Z" fill="#c4ab77"/>
    <path d="M481 359v-138h67v138" fill="#30453c"/>
    <path d="M492 359V234h44v125" fill="#181c19"/>
    <path d="m615 131 185-131v520L615 362Z" fill="#a49674"/>
    <path d="M255 362h360M0 520l255-158m360 0 185 158M380 362l-32 158m170-158 42 158" fill="none" stroke="#554431" strokeWidth="1"/>
    <g transform={`translate(${shift} 0)`}>
      <path d="m335 354 48-23 78 9-54 26Z" fill="#f4eac9"/>
      <path d="M335 354v61l72 10v-59Z" fill="#a7956e"/>
      <path d="m407 366 54-26v58l-54 27Z" fill="#706348"/>
      <path d="m351 345 17-86 34-30 25 54-36 74Z" fill="#385246"/>
      <path d="m368 259 34-30-11 128-40-12Z" fill="#557066"/>
      <path d="m405 422 56-24 175 53-117 26Z" fill="#66543a" opacity=".47"/>
    </g>
    <path d="M90 142v170l95-24V170Z" fill="#4b573e"/>
    <path d="M98 157v136l77-19v-96Z" fill="#d8d9a4"/>
    <path d="M700 177v116l35 20V153Z" fill="#dccc9b"/>
  </svg>;
}

export function Plot({ f }: { f: number }) {
  return <svg viewBox="0 0 800 520" width="100%" height="100%">
    <rect width="800" height="520" fill="#193bb2"/>
    {Array.from({length: 20}, (_, i) => <path key={i} d={`M${i*42} 0v520M0 ${i*42}h800`} stroke="#89a6f0" opacity=".27" fill="none"/>)}
    <path d="M400 0v520M0 260h800" stroke="#cbd9fc" strokeDasharray="5 6" opacity=".6"/>
    <path d={harmonic(7/4, -f * .012, .35 + .65 * out(f, 6, 60))} fill="none" stroke="#f1ff75" strokeWidth="5"/>
    <path d={harmonic(5/4, f * .01)} fill="none" stroke="#e5e9ff" opacity=".71" strokeWidth="1.2"/>
    <circle cx="400" cy="260" r="9" fill="#193bb2" stroke="#fff"/>
  </svg>;
}

export function Blocks({ f }: { f: number }) {
  const lift = out(f, 0, 57);
  const cells = [[0,0,1],[1,0,2],[2,0,2],[3,0,1],[0,1,2],[1,1,4],[2,1,2],[3,1,2],[0,2,2],[1,2,2],[2,2,3],[3,2,1],[0,3,1],[1,3,1],[2,3,2],[3,3,1]];
  return <svg viewBox="0 0 800 520" width="100%" height="100%">
    <rect width="800" height="520" fill="#d4daaf"/>
    <path d="M0 383H800M0 403H800M0 423H800M0 443H800M0 463H800M0 483H800M0 503H800" stroke="#818b6c" strokeWidth="2" opacity=".5"/>
    <g stroke="#253a31" strokeWidth="2.5" strokeLinejoin="round">
      {cells.map(([x, y, z], i) => {
        const cx = 411 + (x-y)*72;
        const base = 237 + (x+y)*31;
        const top = base - z * 30 * lift;
        return <g key={i}>
          <path d={`M${cx-72} ${top}l72 31v${base-top+24}l-72-31Z`} fill="#70573c"/>
          <path d={`M${cx} ${top+31}l72-31v${base-top+24}l-72 31Z`} fill="#493a31"/>
          <path d={`M${cx-72} ${top}l72-31 72 31-72 31Z`} fill={["#728e4e","#96a959","#ae9158","#c48245"][z-1]}/>
          <path d={`M${cx-42} ${top-3}l14-6 14 6-14 6Zm38 12 17-7 17 7-17 7Z`} fill="#d7cd88" stroke="none" opacity=".67"/>
        </g>;
      })}
    </g>
  </svg>;
}

function Film({ f }: { f: number }) {
  const reveal = out(f, 6, 58);
  return <svg viewBox="0 0 800 520" width="100%" height="100%">
    <rect width="800" height="520" fill="#181812"/>
    <path d={`M${250-154*reveal} 436 ${545-18*reveal} 74 662 74 276 436Z`} fill="#ce472a"/>
    <circle cx={583+56*reveal} cy="313" r="127" fill="#ecdaad"/>
    <circle cx={583+56*reveal} cy="313" r="95" fill="#181812"/>
    <path d="M710 101v88M665 145h89" stroke="#ecdaad" strokeWidth="4"/>
  </svg>;
}

export const studies = [
  { id: "pressroom", title: "A place for\nthings I make.", label: "BEN MICHALEK / BOGGERSTHEFISH", links: "WORK     RESEARCH     ARCHIVE", ground: "#eee7d8", ink: "#252320", face: "serif", art: Fish },
  { id: "rooms", title: "Rooms for\nunfinished things", label: "BOGGERSTHEFISH / EXHIBITION", links: "FLOOR PLAN      ENTER A ROOM", ground: "#eee5bd", ink: "#283c33", face: "sans-serif", art: Room },
  { id: "plotter", title: "Draw the\nrelationship.", label: "BOGGERSTHEFISH / DRAWING TABLE", links: "RATIO    [ 7:4 ]      TRACE", ground: "#193bb2", ink: "#f3ff99", face: "monospace", art: Plot },
  { id: "player-manual", title: "World\nManual", label: "BOGGERSTHEFISH / PLAYER'S GUIDE", links: "MAP    INVENTORY    SOURCES", ground: "#b8b6e6", ink: "#242c38", face: "monospace", art: Blocks },
  { id: "leaders", title: "THINGS\nIN MOTION", label: "A BOGGERSTHEFISH PRODUCTION", links: "SELECT A REEL     /     SKIP TO INDEX", ground: "#181812", ink: "#f2dfaf", face: "sans-serif", art: Film },
] as const;

type Study = typeof studies[number];

export function Board({ study }: { study: Study }) {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const mobile = width < 600;
  const { id, title, label, links, ground, ink, face, art: Art } = study;
  const top = mobile ? 48 : 58;
  const border = `1px solid ${ink}`;

  if (id === "rooms") return <AbsoluteFill style={{ background: ground, color: ink }}>
    <div style={{ position: "absolute", inset: mobile ? "186px 22px 98px" : "99px 162px 70px 32px" }}><Art f={f}/></div>
    <p style={rect(25, 23, mobile ? 11 : 16, "monospace")}>{label}</p>
    <h1 style={{ ...rect(mobile ? 20 : 45, mobile ? 56 : 87, mobile ? 56 : 74, face), whiteSpace: "pre-line", fontWeight: 400 }}>{title}</h1>
    <div style={{ ...rect(mobile ? 25 : 940, mobile ? 610 : 465, mobile ? 12 : 14, "monospace"), borderTop: border, paddingTop: 12 }}>{links}</div>
  </AbsoluteFill>;

  if (id === "plotter") return <AbsoluteFill style={{ background: ground, color: ink }}>
    <div style={{ position: "absolute", inset: mobile ? "148px 0 117px" : "39px 125px 77px 125px" }}><Art f={f}/></div>
    <p style={rect(22, 20, mobile ? 10 : 15, face)}>{label}</p>
    <h1 style={{ ...rect(22, mobile ? 56 : 55, mobile ? 35 : 35, face), fontWeight: 400, maxWidth: mobile ? 346 : 300 }}>{title.replace("\n", " ")}</h1>
    <div style={{ ...rect(22, mobile ? 585 : 541, mobile ? 12 : 16, face), right: 22, borderTop: border, paddingTop: 14 }}>{links}</div>
    {!mobile && <p style={{ ...rect(1002, 78, 13, face), width: 200, lineHeight: 1.8 }}>r = 1 + a cos(kt)<br/>k = 7 / 4</p>}
  </AbsoluteFill>;

  if (id === "player-manual") return <AbsoluteFill style={{ background: ground, color: ink }}>
    <div style={{ position: "absolute", top: 14, left: 14, right: 14, height: mobile ? 142 : 148, border: `3px solid ${ink}`, background: "#eff272" }}>
      <p style={rect(13, 13, mobile ? 10 : 15, face)}>{label}</p>
      <h1 style={{ ...rect(11, 39, mobile ? 45 : 80, face), fontWeight: 800, letterSpacing: "-.065em" }}>{title.replace("\n", " ")}</h1>
    </div>
    <div style={{ position: "absolute", inset: mobile ? "212px 14px 100px" : "179px 250px 38px 186px", border: `3px solid ${ink}`, background: "#d4daaf", overflow: "hidden" }}><Art f={f}/></div>
    <p style={{ ...rect(14, mobile ? 169 : 183, mobile ? 12 : 16, face), border, padding: 11, width: mobile ? 362 : 147, lineHeight: 1.65, whiteSpace: "pre-line" }}>{mobile ? links : "MAP\nINVENTORY\nSOURCES"}</p>
    <p style={{ ...rect(mobile ? 15 : 1010, mobile ? 620 : 196, mobile ? 13 : 16, face), width: mobile ? 355 : 190, lineHeight: 1.5 }}>Enthusia server systems<br/>Markets / Guilds / Land</p>
  </AbsoluteFill>;

  if (id === "leaders") return <AbsoluteFill style={{ background: ground, color: ink }}>
    <div style={{ position: "absolute", inset: mobile ? "90px -122px 115px" : "-30px 0 -22px 306px" }}><Art f={f}/></div>
    <p style={rect(27, 29, mobile ? 10 : 15, "monospace")}>{label}</p>
    <h1 style={{ ...rect(22, mobile ? 192 : 208, mobile ? 65 : 131, face), lineHeight: .82, fontWeight: 900, letterSpacing: "-.078em", whiteSpace: "pre-line", transform: `translateX(${-20 * (1-out(f, 4, 48))}px)` }}>{title}</h1>
    <p style={{ ...rect(27, mobile ? 603 : 543, mobile ? 10 : 15, "monospace"), borderTop: border, paddingTop: 11 }}>{links}</p>
  </AbsoluteFill>;

  return <AbsoluteFill style={{ background: ground, color: ink }}>
    <p style={rect(25, 22, mobile ? 10 : 15, "monospace")}>{label}</p>
    <div style={{ position: "absolute", left: 23, right: 23, top, borderTop: border }}/>
    <div style={{ position: "absolute", inset: mobile ? "251px 23px 159px" : "81px 23px 103px 516px", background: "#a73522" }}><Art f={f}/></div>
    <h1 style={{ ...rect(25, mobile ? 78 : 135, mobile ? 61 : 86, face), whiteSpace: "pre-line", lineHeight: .88, fontWeight: 400, letterSpacing: "-.064em", width: mobile ? 345 : 475 }}>{title}</h1>
    <p style={rect(27, mobile ? 541 : 481, mobile ? 12 : 17, "monospace")}>{links}</p>
    <p style={{ ...rect(27, mobile ? 613 : 548, mobile ? 13 : 17), right: 27, borderTop: border, paddingTop: 14 }}>Software, research, worlds and their records.</p>
  </AbsoluteFill>;
}
