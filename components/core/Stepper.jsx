import React from "react";

/** Tap-to-rescale servings control (− value +). Bounded by min/max. */
export function Stepper({ value, min = 2, max = 12, onChange }) {
  const wrap = { display: "inline-flex", alignItems: "center", border: "1px solid var(--line-field)", borderRadius: "var(--r-control)" };
  const btn = {
    width: 32, height: 32, border: "none", background: "var(--surface-card)",
    cursor: "pointer", fontSize: 18, color: "var(--ink-800)",
    transition: "background var(--dur-press) var(--ease-standard)",
  };
  const num = { minWidth: 40, textAlign: "center", fontWeight: 600, fontSize: 14, fontVariantNumeric: "tabular-nums" };
  return (
    <div style={wrap}>
      <button style={btn} aria-label="Fewer" onClick={() => onChange(Math.max(min, value - 1))}>−</button>
      <span style={num}>{value}</span>
      <button style={btn} aria-label="More" onClick={() => onChange(Math.min(max, value + 1))}>+</button>
    </div>
  );
}
