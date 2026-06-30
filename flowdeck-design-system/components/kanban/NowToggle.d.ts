export interface NowToggleProps {
  /** Whether this card is the current NOW. */
  active?: boolean;
  onClick?: () => void;
  size?: "xs" | "sm" | "md";
  /** Compact form: shows "◉ NOW" instead of the full Korean label — for narrow cards. */
  compact?: boolean;
  /** Override the idle label (default "지금 집중", or "NOW" when compact). */
  label?: string;
  /** Override the active label (default "지금 집중 중", or "NOW" when compact). */
  labelActive?: string;
  style?: React.CSSProperties;
}

/**
 * The signature "지금 집중(◉)" toggle — marks the single NOW task on a board.
 * @startingPoint section="Kanban" subtitle="NOW focus toggle — idle, active, compact" viewport="700x120"
 */
export function NowToggle(props: NowToggleProps): JSX.Element;
