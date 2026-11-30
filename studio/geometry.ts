export type InkLine = { d: string; weight: number; opacity: number };

const tau = 2 * Math.PI;
const fishOutline = "M76 260C126 160 232 126 348 139C460 153 521 211 570 244C617 234 666 182 730 163L699 256L726 348C664 331 619 283 571 273C513 302 454 365 340 379C213 395 122 347 76 260Z";

export { fishOutline };

// A cross section of the body grows from the nose, then tapers toward the tail.
export function fishLines() {
  const sections: InkLine[] = [];
  for (let i = 1; i < 76; i++) {
    const t = i / 76;
    const x = 77 + 496 * t;
    const half = 122 * Math.pow(Math.sin(Math.PI * t), 0.8) * (1.17 - 0.45 * t);
    const spine = 260 + 12 * Math.sin(Math.PI * t);
    const points = Array.from({ length: 43 }, (_, j) => {
      const v = (j / 42) * 2 - 1;
      const swing = 14 * Math.sin(v * Math.PI) * Math.sin(Math.PI * t);
      return `${(x + swing + 15 * v * v).toFixed(1)} ${(spine + half * v).toFixed(1)}`;
    });
    sections.push({ d: `M${points.join("L")}`, weight: i % 5 === 0 ? 2 : 0.92, opacity: 0.8 });
  }
  return sections;
}

export function currents(phase: number) {
  return Array.from({ length: 27 }, (_, row) => {
    const points = Array.from({ length: 105 }, (_, col) => {
      const x = col * 8 - 16;
      const pressure = Math.exp(-Math.pow((x - 367) / 239, 2));
      const y = 13 + 18.4 * row + (48 * Math.cos(x / 121 + row / 7 + phase) + 20 * Math.sin(x / 204 - row / 4)) * pressure;
      return `${x} ${y.toFixed(2)}`;
    });
    return `M${points.join("L")}`;
  });
}

export function harmonic(ratio: number, phase: number, progress = 1, turns = 4) {
  const count = Math.max(2, Math.ceil(progress * 660));
  const points = Array.from({ length: count }, (_, i) => {
    const t = tau * turns * progress * i / (count - 1);
    const x = 400 + (206 + 72 * Math.cos(ratio * t + phase)) * Math.cos(t);
    const y = 260 + (178 + 59 * Math.cos(ratio * t + phase)) * Math.sin(t);
    return `${x.toFixed(2)} ${y.toFixed(2)}`;
  });
  return `M${points.join("L")}`;
}
