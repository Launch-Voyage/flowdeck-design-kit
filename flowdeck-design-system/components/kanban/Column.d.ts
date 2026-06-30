export interface ColumnProps {
  title: string;
  /** Card count shown as a chip next to the title. */
  count?: number;
  /** Highlight as the active drop target (uses --drop-ring). */
  isDropTarget?: boolean;
  /** Hide the delete control (e.g. the Doing column can't be removed); shows a dashed, disabled ✕. */
  locked?: boolean;
  /** Tooltip on the locked ✕. */
  lockedHint?: string;
  /** Show the header tool icons (rename / delete). */
  showTools?: boolean;
  onRename?: () => void;
  onDelete?: () => void;
  onAddCard?: () => void;
  onDragOver?: React.DragEventHandler;
  onDragLeave?: React.DragEventHandler;
  onDrop?: React.DragEventHandler;
  /** Task cards. */
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

/**
 * Kanban column shell — header (title, count, rename, delete) + card drop zone.
 * @startingPoint section="Kanban" subtitle="Column — header, count, drop target" viewport="320x260"
 */
export function Column(props: ColumnProps): JSX.Element;
