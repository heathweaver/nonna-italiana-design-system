export interface ChecklistItemProps {
  checked?: boolean;
  name: string;
  /** Amount, shown right beside the name in green (shopping-list convention). */
  qty?: string;
  /** Optional single/double-letter source-recipe badge. */
  badge?: string;
  onToggle: () => void;
}

/**
 * A checkable ingredient / grocery row. Quantity sits immediately after the name (not
 * pushed to the far edge). Checked = green box, struck-through faint label.
 */
export declare function ChecklistItem(props: ChecklistItemProps): JSX.Element;
