"use client";

import { useId, useState } from "react";
import { harmonic } from "../../studio/geometry";

const ratios = [
  { label: "1 : 1", cycles: 1, turns: 1 },
  { label: "5 : 4", cycles: 5, turns: 4 },
  { label: "7 : 4", cycles: 7, turns: 4 },
  { label: "9 : 5", cycles: 9, turns: 5 },
];

export function DrawingTable() {
  const label = useId();
  const phaseInput = useId();
  const [selection, setSelection] = useState(2);
  const [angle, setAngle] = useState(0);
  const { cycles, turns } = ratios[selection];
  const phase = angle * Math.PI / 180;
  const trace = harmonic(cycles / turns, phase, 1, turns);
  const baseline = harmonic(1, 0, 1, 1);
  const description = `${cycles} radial cycles in ${turns} ${turns === 1 ? "turn" : "turns"}, phase ${angle} degrees`;

  return (
    <div className="drawing-table">
      <figure className="plot-plate">
        <svg viewBox="0 0 800 520" role="img" aria-labelledby={label}>
          <title id={label}>{description}</title>
          <path d="M400 0v520M0 260h800" stroke="currentColor" strokeDasharray="5 7" opacity=".55" />
          <path d={baseline} fill="none" stroke="#e5e9ff" opacity=".53" strokeWidth="1.5" />
          <path d={trace} fill="none" stroke="#f2ff8d" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="400" cy="260" r="7" fill="#1b39a0" stroke="currentColor" />
        </svg>
      </figure>
      <div className="plot-instruments">
        <fieldset>
          <legend>Cycles per turn</legend>
          <div className="plot-ratios">
            {ratios.map((ratio, index) => (
              <button type="button" key={ratio.label} aria-pressed={selection === index} onClick={() => setSelection(index)}>
                {ratio.label}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="plot-phase">
          <label htmlFor={phaseInput}>Phase <span aria-hidden="true">{angle}°</span></label>
          <input id={phaseInput} type="range" min={0} max={360} step={5} value={angle}
            aria-valuetext={`${angle} degrees`} onChange={(event) => setAngle(Number(event.target.value))} />
        </div>
      </div>
      <p className="plot-key" role="status">
        The yellow curve closes after {cycles} {cycles === 1 ? "cycle" : "cycles"} and {turns} {turns === 1 ? "turn" : "turns"}. The white line is the 1 : 1 reference.
      </p>
    </div>
  );
}
