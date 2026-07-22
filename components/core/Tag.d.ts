import React from "react";

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** `category` = green pill; `eyebrow` = bare uppercase green label; `caution` = amber confidence flag; `neutral` = grey. */
  tone?: "category" | "eyebrow" | "caution" | "neutral";
  children: React.ReactNode;
}

/**
 * Small text label: recipe category pill, section eyebrow, or intake confidence chip.
 * Always text — never carries an icon. Color is the only variable; shape stays a pill.
 */
export declare function Tag(props: TagProps): JSX.Element;
