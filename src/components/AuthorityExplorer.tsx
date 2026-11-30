"use client";
import { useState } from "react";
const steps = [
  {
    label: "Propose",
    title: "A candidate, not a conclusion.",
    body: "A model, heuristic or learned field proposes a change or suggests where to look. It can direct attention; it cannot certify its own answer.",
  },
  {
    label: "Inspect",
    title: "Ask what the evidence supports.",
    body: "The candidate is checked against the declared evidence contract. Missing or conflicting evidence remains visible. A persuasive explanation does not fill the gap.",
  },
  {
    label: "Verify",
    title: "The authority boundary.",
    body: "A declared verifier decides whether the proposed change is supported within its scope. Rejection, repair and abstention are valid outcomes; acceptance is not the default.",
  },
  {
    label: "Record",
    title: "Keep the reason for the change.",
    body: "An accepted transition carries its provenance and receipt. Replay and integrity checks support inspection within their stated limits; a valid hash alone is not proof of truth.",
  },
];
export function AuthorityExplorer() {
  const [active, setActive] = useState(0);
  return (
    <section
      className="diagram-explorer"
      aria-label="Explore the proposal-to-authority boundary"
    >
      <div className="diagram-steps">
        {steps.map((s, i) => (
          <button
            key={s.label}
            type="button"
            aria-pressed={i === active}
            aria-controls="authority-explanation"
            onClick={() => setActive(i)}
          >
            <b>0{i + 1}</b>
            {s.label} <span aria-hidden="true">→</span>
          </button>
        ))}
      </div>
      <div
        id="authority-explanation"
        className="diagram-detail"
        aria-live="polite"
      >
        <h3>{steps[active].title}</h3>
        <p>{steps[active].body}</p>
      </div>
      <p className="diagram-caption">
        Illustrative architecture · select a step to explore · not a running
        verifier or benchmark
      </p>
    </section>
  );
}
