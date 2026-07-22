export interface StepperProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
}

/**
 * Servings stepper — the tap-to-rescale control beside "Ingredients".
 * Changing it should rescale ingredient quantities inline in the consuming view.
 * Tabular-nums keep the number from shifting width.
 */
export declare function Stepper(props: StepperProps): JSX.Element;
