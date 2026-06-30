import React from "react";
import { PriorityLabel } from "../data/PriorityLabel.jsx";

/** Default note glyph — an inline note icon (replaces the old ✎ per DS update D2). */
function NoteGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
      <path d="M14 3v4a1 1 0 0 0 1 1h4" />
      <path d="M5 3h9l5 5v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
      <path d="M9 13h6M9 17h4" />
    </svg>
  );
}

/** Static in-card NOW chip — the default NOW indicator, sits in the meta row. */
function NowChip() {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        padding: "5px 10px",
        fontFamily: "var(--font-sans)",
        fontSize: 12,
        fontWeight: "var(--fw-semibold)",
        lineHeight: 1,
        color: "#fff",
        background: "var(--focus)",
        border: "1px solid var(--focus)",
        borderRadius: "var(--radius-pill)",
        whiteSpace: "nowrap",
      }}
    >
      <span style={{ fontSize: 13 }}>◉</span> NOW
    </span>
  );
}

/**
 * Kanban task card. The NOW card per board gets a Focus-red border + glow, and
 * the NOW signal shows as an in-card "◉ NOW" chip in the meta row (matching the
 * Flowdeck board). Pass an interactive `actions` node (e.g. <NowToggle compact>)
 * to make it toggleable; set `showNowBadge` for the legacy floating badge instead.
 */
export function TaskCard({
  title,
  priority = "p2",
  priorityText,
  due,
  hasNote = false,
  noteIcon,
  isNow = false,
  showNowBadge = false,
  dimmed = false,
  dim,
  dimStrength = 0.5,
  actions = null,
  footer = null,
  draggable = false,
  dragging = false,
  onClick,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
  style = {},
  ...rest
}) {
  // `dim` (new) takes precedence; falls back to legacy `dimmed && !isNow`.
  const isDim = dim != null ? dim : dimmed && !isNow;
  // NOW slot in the meta row: explicit actions > legacy footer > auto chip when NOW.
  const nowSlot = actions || footer || (isNow && !showNowBadge ? <NowChip /> : null);

  return (
    <div
      onClick={onClick}
      className="fd-taskcard"
      draggable={draggable}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragOver={onDragOver}
      onDrop={onDrop}
      style={{
        position: "relative",
        background: "var(--surface-card)",
        border: isNow ? "2px solid var(--focus)" : "1px solid var(--line)",
        borderRadius: "var(--radius-sm)",
        padding: isNow ? 13 : 14,
        boxShadow: dragging ? "var(--shadow-lg)" : isNow ? "var(--shadow-now)" : "var(--shadow-xs)",
        opacity: isDim ? dimStrength : 1,
        transform: dragging ? "rotate(1.5deg) scale(1.02)" : "none",
        cursor: draggable ? (dragging ? "grabbing" : "grab") : onClick ? "pointer" : "default",
        transition: "box-shadow var(--dur-base) var(--ease-out), opacity var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out), transform var(--dur-fast) var(--ease-out)",
        ...style,
      }}
      {...rest}
    >
      {isNow && showNowBadge ? (
        <span
          style={{
            position: "absolute",
            top: -10,
            right: 12,
            fontFamily: "var(--font-sans)",
            fontSize: 10,
            fontWeight: "var(--fw-extrabold)",
            letterSpacing: "0.08em",
            color: "#fff",
            background: "var(--focus)",
            padding: "2px 9px",
            borderRadius: "var(--radius-pill)",
          }}
        >
          NOW
        </span>
      ) : null}

      {/* Title row — title + note icon */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
        <div
          style={{
            flex: 1,
            fontFamily: "var(--font-sans)",
            fontSize: 13.5,
            fontWeight: "var(--fw-semibold)",
            lineHeight: 1.4,
            color: "var(--ink)",
          }}
        >
          {title}
        </div>
        {hasNote ? (
          <span aria-label="메모 있음" title="메모" style={{ display: "inline-flex", flex: "none", marginTop: 1, color: "var(--muted)" }}>
            {noteIcon || <NoteGlyph />}
          </span>
        ) : null}
      </div>

      {/* Meta row — priority + due + NOW slot (right-aligned) */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10 }}>
        <PriorityLabel level={priority} text={priorityText} />
        {due ? (
          <span style={{ fontSize: 12, color: "var(--muted)", fontFamily: "var(--font-sans)", fontVariantNumeric: "tabular-nums" }}>
            {due}
          </span>
        ) : null}
        {nowSlot ? <div style={{ marginLeft: "auto", display: "inline-flex" }}>{nowSlot}</div> : null}
      </div>
    </div>
  );
}
