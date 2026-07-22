import React from "react";

/**
 * Nonna Italiana primary/secondary/ghost action.
 * One dark-green primary per view; press feedback is a background shift only.
 */
export function Button({ variant = "primary", size = "md", full = false, children, ...rest }) {
  const pads = { sm: "9px 15px", md: "15px 30px", lg: "16px 30px" };
  const fonts = { sm: 13, md: 15.5, lg: 15.5 };
  const base = {
    fontFamily: "var(--font-sans)",
    fontWeight: 600,
    fontSize: fonts[size],
    border: "none",
    cursor: "pointer",
    borderRadius: "var(--r-action)",
    padding: pads[size],
    width: full ? "100%" : "auto",
    transition: "background var(--dur-press) var(--ease-standard), color var(--dur-press) var(--ease-standard)",
  };
  const variants = {
    primary: { background: "var(--action-bg)", color: "var(--action-fg)" },
    secondary: { background: "var(--surface-card)", color: "var(--green-600)", border: "1px solid var(--line-strong)" },
    ghost: { background: "transparent", color: "var(--green-600)", padding: size === "sm" ? "2px 0" : "6px 0" },
  };
  return (
    <button style={{ ...base, ...variants[variant] }} {...rest}>
      {children}
    </button>
  );
}
