import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual weight. One `primary` per view. */
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  /** Stretch to container width (mobile CTA). */
  full?: boolean;
  children: React.ReactNode;
}

/**
 * The single dark-green call to action. Never use more than one `primary` on a screen;
 * secondary is hairline-outlined white, ghost is a bare green text link (e.g. "+ Add a dinner").
 * Press feedback is a background shift only — no scale, no shadow, no bounce.
 * @startingPoint section="Core" subtitle="Primary / secondary / ghost action" viewport="700x150"
 */
export declare function Button(props: ButtonProps): JSX.Element;
