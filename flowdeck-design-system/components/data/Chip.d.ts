export interface ChipProps {
  children?: React.ReactNode;
  /** Color tone. "neutral" is the calm default. */
  tone?: "neutral" | "indigo" | "focus" | "success" | "danger";
  /** Leading color dot. */
  dot?: boolean;
  size?: "sm" | "md";
  style?: React.CSSProperties;
}

/**
 * General-purpose neutral chip / tag — column status, counts, metadata.
 * Distinct from PriorityLabel (which is reserved for priority/status semantics).
 * @startingPoint section="Data" subtitle="Chip — neutral, indigo, focus, success" viewport="700x120"
 */
export function Chip(props: ChipProps): JSX.Element;
