import React from "react";

/** IT/EN language switch (or any 2-option segmented control). Flips the whole recipe. */
export function SegmentedToggle({ options, value, onChange }) {
  const wrap = { display: "inline-flex", border: "1px solid var(--line-field)", borderRadius: "var(--r-control)", overflow: "hidden" };
  const seg = (active) => ({
    border: "none",
    cursor: "pointer",
    fontFamily: "var(--font-sans)",
    fontWeight: 600,
    fontSize: 12,
    padding: "5px 13px",
    background: active ? "var(--green-600)" : "var(--surface-card)",
    color: active ? "var(--action-fg)" : "var(--ink-400)",
    transition: "background var(--dur-press) var(--ease-standard)",
  });
  return (
    <div style={wrap}>
      {options.map((o) => (
        <button key={o.value} style={seg(o.value === value)} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
