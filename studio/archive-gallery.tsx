import { useState } from "react";

export const app = { title: "Archive gallery study", target: "web", size: [960, 560] };
export const steps = [{ press: "proof" }, { press: "lineage" }, { press: "notes" }];

const exhibits = [
  { id: "proof", title: "Proof bank", caption: "Receipts and experiments, with boundaries beside each result." },
  { id: "lineage", title: "Project lineage", caption: "The projects that preceded the current research." },
  { id: "notes", title: "Field notes", caption: "Earlier writing and project snapshots." },
];

export default function Gallery() {
  const [selected, select] = useState(0);
  const exhibit = exhibits[selected];
  return <main style={{ position: "relative", padding: 28, background: "#e9dbb0", color: "#263e33", minHeight: "100vh", fontFamily: "sans-serif" }}>
    <h1 style={{ margin: "0 0 16px", fontWeight: 400, fontSize: 48 }}>The archive</h1>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, minHeight: 175, padding: "24px 4vw", background: "#b6a475" }}>
      {exhibits.map((door, index) => <button type="button" key={door.id} data-testid={door.id} onClick={() => select(index)}
        style={{ textAlign: "left", background: selected === index ? "#263e33" : "#d9c896", color: selected === index ? "#f4e8c7" : "#263e33", border: "2px solid #263e33", padding: 16, fontSize: 17 }}>
        {door.title}
      </button>)}
    </div>
    <h2 style={{ fontWeight: 500 }}>{exhibit.title}</h2>
    <p>{exhibit.caption}</p>
  </main>;
}
