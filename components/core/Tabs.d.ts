export interface TabItem {
  value: string;
  label: string;
}
export interface TabsProps {
  tabs: TabItem[];
  value: string;
  onChange: (value: string) => void;
  /** Uppercase, wide-tracked labels with a 3px underline (week planner). Default is title-case, 2px. */
  uppercase?: boolean;
}

/**
 * Underline tab bar for the Menu · Grocery · Prep tri-tab (recipe detail and week planner).
 * Exactly one active tab; active gets a green underline and ink text, inactive is faint.
 * This is the ONE navigation pattern — do not stack a second nav row above it.
 * @startingPoint section="Core" subtitle="Menu · Grocery · Prep tri-tab" viewport="700x120"
 */
export declare function Tabs(props: TabsProps): JSX.Element;
