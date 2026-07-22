export interface SegmentedOption {
  value: string;
  label: string;
}
export interface SegmentedToggleProps {
  options: SegmentedOption[];
  value: string;
  onChange: (value: string) => void;
}

/**
 * Two/three-option segmented control. The signature use is the IT/EN language switch
 * at the top of a recipe — selecting flips the ENTIRE recipe's content, never a per-field toggle.
 * @startingPoint section="Core" subtitle="IT/EN segmented switch" viewport="700x120"
 */
export declare function SegmentedToggle(props: SegmentedToggleProps): JSX.Element;
