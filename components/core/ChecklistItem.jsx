import React from "react";

/** Checkable list row — ingredient / grocery item. Qty sits right beside the name. */
export function ChecklistItem({ checked = false, name, qty, badge, onToggle }) {
  const row = { display: "flex", alignItems: "center", gap: 12, padding: "12px 2px", borderBottom: "1px solid var(--line-100)", cursor: "pointer" };
  const box = {
    width: 20, height: 20, flex: "none", borderRadius: "var(--r-check)",
    display: "grid", placeItems: "center", fontSize: 12, lineHeight: 1,
    background: checked ? "var(--green-600)" : "var(--surface-card)",
    border: `1.7px solid ${checked ? "var(--green-600)" : "#cdd3c4"}`,
    color: checked ? "#fff" : "transparent",
  };
  const label = { fontSize: 14.5, fontWeight: 600, color: checked ? "var(--ink-200)" : "var(--ink-800)", textDecoration: checked ? "line-through" : "none" };
  const q = { fontSize: 14.5, fontWeight: 600, color: "var(--green-600)", fontVariantNumeric: "tabular-nums" };
  const bdg = { width: 19, height: 19, flex: "none", borderRadius: "var(--r-badge)", display: "grid", placeItems: "center", fontSize: 10, fontWeight: 700, color: "#fff", background: "#b7bdb0" };
  return (
    <div style={row} onClick={onToggle}>
      <span style={box}>✓</span>
      <span style={label}>{name}</span>
      {qty ? <span style={q}>{qty}</span> : null}
      {badge ? <span style={bdg}>{badge}</span> : null}
    </div>
  );
}
