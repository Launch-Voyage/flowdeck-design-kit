export interface EmptyStateProps {
  /** Icon node, shown in a soft tile. */
  icon?: React.ReactNode;
  title: string;
  description?: string;
  /** CTA node (usually a <Button>). */
  action?: React.ReactNode;
  /** Tighter padding for empty columns vs. full-page empty projects. */
  compact?: boolean;
  style?: React.CSSProperties;
}

/** Empty-state block — icon + message + CTA for empty projects and columns. */
export function EmptyState(props: EmptyStateProps): JSX.Element;
