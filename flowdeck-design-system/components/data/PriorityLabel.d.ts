export interface PriorityLabelProps {
  /** p1 = Focus-red, p2 = Indigo, p3 = Gray, done = green. */
  level?: "p1" | "p2" | "p3" | "done";
  /** Override the default text (e.g. "1순위 · 오늘"). */
  text?: string;
  /** Show the leading color dot. */
  dot?: boolean;
  style?: React.CSSProperties;
}

/**
 * Priority / status label — always pairs color with text for accessibility.
 * @startingPoint section="Data" subtitle="Priority labels — P1/P2/P3/done" viewport="700x130"
 */
export function PriorityLabel(props: PriorityLabelProps): JSX.Element;
