export type DrawingKind =
  | "field"
  | "authority"
  | "archive"
  | "swarm"
  | "world"
  | "capture";
/** Explanatory vector drawings, never benchmark or runtime telemetry. */
export function SystemDrawing({ kind = "field" }: { kind?: DrawingKind }) {
  if (kind === "field")
    return (
      <svg viewBox="0 0 520 440" fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth=".7" opacity=".18">
          {Array.from({ length: 11 }, (_, i) => (
            <path key={i} d={`M${45 + i * 43} 30V405M25 ${40 + i * 35}H500`} />
          ))}
        </g>
        <g stroke="currentColor" strokeWidth="1.1">
          {Array.from({ length: 15 }, (_, i) => (
            <path
              key={i}
              opacity={0.22 + i * 0.035}
              d={`M${38 + i * 5} ${220 - i * 5} C${130 - i * 2} ${20 + i * 7},${320 + i * 5} ${25 + i * 6},${453 - i * 2} ${220 + i * 2} C${330 + i * 2} ${420 - i * 5},${130 - i * 2} ${415 - i * 6},${38 + i * 5} ${220 - i * 5}Z`}
            />
          ))}
        </g>
        <g stroke="currentColor" strokeWidth="1">
          <path
            d="M85 220 170 120 300 95 415 210 325 328 182 315 85 220 310 210 300 95M170 120l140 90-128 105M415 210H85M310 210l15 118"
            opacity=".55"
          />
          <path
            d="M310 210l-70-65-70-25M240 145l60-50M240 145l-58 170"
            strokeDasharray="3 5"
            opacity=".4"
          />
        </g>
        {[
          [85, 220],
          [170, 120],
          [300, 95],
          [415, 210],
          [325, 328],
          [182, 315],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r="6"
              fill="var(--bg)"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <circle cx={x} cy={y} r="2" fill="currentColor" />
          </g>
        ))}
        <circle
          cx="310"
          cy="210"
          r="15"
          fill="var(--bg)"
          stroke="currentColor"
        />
        <circle cx="310" cy="210" r="6" fill="currentColor" />
        <g
          fill="currentColor"
          fontFamily="monospace"
          fontSize="8"
          letterSpacing="1"
        >
          <text x="62" y="245">
            CONSTRAINT
          </text>
          <text x="281" y="76">
            EVIDENCE
          </text>
          <text x="325" y="194">
            REVISION
          </text>
          <text x="335" y="346">
            STATE
          </text>
          <text x="25" y="420">
            FIG. 01
          </text>
          <text x="377" y="420">
            RELATIONS / REVISIONS
          </text>
        </g>
        <path
          d="M35 65V40h25M460 378h25v-25"
          stroke="currentColor"
          opacity=".6"
        />
      </svg>
    );
  if (kind === "authority")
    return (
      <svg viewBox="0 0 540 330" fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="1">
          <rect x="24" y="110" width="116" height="94" />
          <path d="M140 157h62M338 157h62M270 225v54h-130" />
          <path d="m195 152 7 5-7 5m198-10 7 5-7 5" />
          <path d="m270 89 68 68-68 68-68-68Z" />
          <rect x="400" y="110" width="116" height="94" />
          <circle cx="270" cy="157" r="25" strokeDasharray="3 4" />
        </g>
        <g
          fill="currentColor"
          fontFamily="monospace"
          fontSize="11"
          textAnchor="middle"
        >
          <text x="82" y="151">
            PROPOSE
          </text>
          <text x="82" y="171" fontSize="8">
            candidate state
          </text>
          <text x="270" y="161">
            VERIFY
          </text>
          <text x="458" y="151">
            COMMIT
          </text>
          <text x="458" y="171" fontSize="8">
            with receipt
          </text>
          <text x="175" y="298" fontSize="9">
            REJECT / REPAIR / ABSTAIN
          </text>
          <text x="270" y="57" fontSize="9">
            EVIDENCE GOVERNS THE CROSSING
          </text>
        </g>
      </svg>
    );
  if (kind === "archive" || kind === "capture")
    return (
      <svg viewBox="0 0 540 330" fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="1">
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={60 + i * 12} y={65 + i * 14} width="125" height="170" />
              <path d={`M${78 + i * 12} ${102 + i * 14}h80m-80 18h60`} />
            </g>
          ))}
          <path d="M215 165h64m-7-5 7 5-7 5" />
          <rect x="300" y="78" width="165" height="174" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M318 ${110 + i * 26}h128`} />
          ))}
          <path d="M355 78v174" />
          <circle cx="435" cy="269" r="18" />
          <path d="m427 269 6 6 10-12" />
        </g>
        <g
          fill="currentColor"
          fontFamily="monospace"
          fontSize="9"
          textAnchor="middle"
        >
          <text x="140" y="286">
            PRESERVE THE ORIGINAL
          </text>
          <text x="380" y="56">
            {kind === "capture" ? "CAPTURE / CATALOGUE" : "INDEX / PROVENANCE"}
          </text>
        </g>
      </svg>
    );
  if (kind === "swarm")
    return (
      <svg viewBox="0 0 540 330" fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="1">
          <rect x="205" y="36" width="130" height="58" />
          <path d="M270 94v38M100 132h340M100 132v38M270 132v38M440 132v38" />
          {[100, 270, 440].map((x, i) => (
            <g key={x}>
              <rect x={x - 60} y="170" width="120" height="58" />
              <path d={`M${x} 228v40H270`} />
              <text
                x={x}
                y="204"
                fill="currentColor"
                stroke="none"
                fontFamily="monospace"
                fontSize="10"
                textAnchor="middle"
              >
                WORKER {i + 1}
              </text>
            </g>
          ))}
          <path d="M270 268v25" />
        </g>
        <g
          fill="currentColor"
          fontFamily="monospace"
          fontSize="10"
          textAnchor="middle"
        >
          <text x="270" y="71">
            BOUNDED TASK
          </text>
          <text x="270" y="315">
            REVIEW / RECORD / CONTINUE
          </text>
        </g>
      </svg>
    );
  return (
    <svg viewBox="0 0 540 330" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth=".8" opacity=".4">
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={`M${55 + i * 25} ${150 - i * 13}l220 115M${55 + i * 25} ${150 + i * 13}l220-115`}
          />
        ))}
      </g>
      <g stroke="currentColor" strokeWidth="1.4">
        {[
          [190, 120, 54],
          [290, 175, 70],
          [370, 115, 40],
        ].map(([x, y, h]) => (
          <g key={x}>
            <path
              d={`M${x} ${y - h}l45 24v${h}l-45 24-45-24v-${h}Z M${x - 45} ${y - h + 24}l45 24 45-24 M${x} ${y - h + 48}v${h}`}
            />
          </g>
        ))}
      </g>
      <g fill="currentColor" fontFamily="monospace" fontSize="9">
        <text x="65" y="283">
          WORLD / ECONOMY / COMMUNITY
        </text>
      </g>
    </svg>
  );
}
