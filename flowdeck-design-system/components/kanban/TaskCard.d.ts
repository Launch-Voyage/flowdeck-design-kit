import React from "react";

export interface TaskCardProps {
  title: string;
  priority?: "p1" | "p2" | "p3" | "done";
  /** Override priority label text, e.g. "1순위 · 오늘". */
  priorityText?: string;
  /** Due-date string, shown next to the priority label. */
  due?: string;
  hasNote?: boolean;
  /** Replace the default note icon (defaults to an inline note glyph). */
  noteIcon?: React.ReactNode;
  /** The single NOW card — Focus border + glow + in-card "◉ NOW" chip in the meta row. */
  isNow?: boolean;
  /** Use the legacy floating "NOW" pill above the card instead of the in-card chip. Default false. */
  showNowBadge?: boolean;
  /** Legacy: dims when true AND not the NOW card. Prefer `dim`. */
  dimmed?: boolean;
  /** Explicit dim control (overrides `dimmed`). */
  dim?: boolean;
  /** Dim opacity when dimmed (default 0.5). */
  dimStrength?: number;
  /** Right-aligned NOW slot in the meta row — e.g. an interactive <NowToggle compact />. (`footer` is an alias.) */
  actions?: React.ReactNode;
  footer?: React.ReactNode;
  /** Enable native drag; passes through drag handlers + shows grab cursor. */
  draggable?: boolean;
  /** Apply the lifted dragging style. */
  dragging?: boolean;
  onClick?: () => void;
  onDragStart?: React.DragEventHandler;
  onDragEnd?: React.DragEventHandler;
  onDragOver?: React.DragEventHandler;
  onDrop?: React.DragEventHandler;
  style?: React.CSSProperties;
}

/**
 * Kanban task card with NOW-focus treatment, footer actions, and drag support.
 * @startingPoint section="Kanban" subtitle="Task card — default, NOW, dimmed, with action" viewport="320x180"
 */
export function TaskCard(props: TaskCardProps): JSX.Element;
