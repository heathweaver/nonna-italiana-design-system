import React from "react";

/** Underline tab bar — Menu · Grocery · Prep (recipe & week planner). */
export function Tabs({ tabs, value, onChange, uppercase = false }) {
  const row = { display: "flex", gap: 30, borderBottom: "1px solid var(--line-300)" };
  const tab = (active) => ({
    background: "none",
    border: "none",
    cursor: "pointer",
    fontFamily: "var(--font-sans)",
    fontWeight: uppercase ? 700 : 600,
    fontSize: uppercase ? 13 : 15,
    letterSpacing: uppercase ? "var(--ls-eyebrow)" : 0,
    textTransform: uppercase ? "uppercase" : "none",
    padding: "0 0 14px",
    marginBottom: -1,
    color: active ? "var(--ink-800)" : "var(--ink-200)",
    borderBottom: `${uppercase ? 3 : 2}px solid ${active ? "var(--green-600)" : "transparent"}`,
  });
  return (
    <div style={row}>
      {tabs.map((t) => (
        <button key={t.value} style={tab(t.value === value)} onClick={() => onChange(t.value)}>
          {t.label}
        </button>
      ))}
    </div>
  );
}
