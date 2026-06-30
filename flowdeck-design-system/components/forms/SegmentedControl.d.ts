export interface SegmentOption {
  value: string;
  label: string;
  /** "focus" makes the selected segment Focus-red (use for P1). */
  tone?: "default" | "focus";
}

export interface SegmentedControlProps {
  options: SegmentOption[];
  value: string;
  onChange?: (value: string) => void;
  style?: React.CSSProperties;
}

/** Inline segmented selector — priority (P1/P2/P3), sort mode, etc. */
export function SegmentedControl(props: SegmentedControlProps): JSX.Element;
