import React from "react";

/** Category pill (green tint) or a course/source marker. Text-only, no icon. */
export function Tag({ tone = "category", children, ...rest }) {
  const tones = {
    category: { background: "var(--green-tint)", color: "var(--green-700)" },
    eyebrow: { background: "transparent", color: "var(--green-400)", textTransform: "uppercase", letterSpacing: "var(--ls-eyebrow)", padding: 0, fontSize: 12 },
    caution: { background: "var(--amber-tint)", color: "var(--amber-600)" },
    neutral: { background: "#EFEFEA", color: "var(--ink-350)" },
  };
  const base = {
    display: "inline-block",
    fontFamily: "var(--font-sans)",
    fontWeight: 600,
    fontSize: 11,
    lineHeight: 1.3,
    padding: "4px 11px",
    borderRadius: "var(--r-pill)",
  };
  return (
    <span style={{ ...base, ...tones[tone] }} {...rest}>
      {children}
    </span>
  );
}
