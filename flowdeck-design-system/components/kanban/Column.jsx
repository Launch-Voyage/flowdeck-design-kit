import React from "react";
import { Chip } from "../data/Chip.jsx";

function Glyph({ d, size = 13 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
      {d}
    </svg>
  );
}
const PENCIL = <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></>;
const X = <><path d="M18 6 6 18" /><path d="M6 6l12 12" /></>;
const PLUS = <><path d="M12 5v14M5 12h14" /></>;

/**
 * Kanban column — header (title, count, rename, delete) + a card drop zone.
 * Header tools match the Flowdeck board: a bordered pencil (rename) and a
 * Focus-red bordered ✕ (delete). A `locked` column shows a dashed, disabled ✕
 * instead. Drop target uses the --drop-ring token. Pass cards as children.
 */
export function Column({
  title,
  count,
  isDropTarget = false,
  locked = false,
  lockedHint = "삭제할 수 없어요 — NOW 표시에 필요",
  showTools = true,
  onRename,
  onDelete,
  onAddCard,
  onDragOver,
  onDragLeave,
  onDrop,
  children,
  style = {},
}) {
  return (
    <section
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      style={{
        background: isDropTarget ? "var(--drop-bg)" : "var(--surface-card)",
        border: "1px solid var(--line)",
        borderRadius: "var(--radius-lg)",
        padding: 14,
        boxShadow: isDropTarget ? "var(--drop-ring)" : "none",
        transition: "background var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)",
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 14, minHeight: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 12, fontWeight: "var(--fw-bold)", letterSpacing: "0.05em", textTransform: "uppercase", color: "var(--muted)" }}>
            {title}
          </span>
          {typeof count === "number" ? <Chip size="sm">{count}</Chip> : null}
        </div>

        {showTools ? (
          <div style={{ display: "flex", gap: 4 }}>
            {onAddCard ? <ToolBox label="카드 추가" onClick={onAddCard} glyph={PLUS} /> : null}
            {onRename ? <ToolBox label="이름 변경" onClick={onRename} glyph={PENCIL} /> : null}
            {locked ? (
              <ToolBox label={lockedHint} glyph={X} variant="locked" />
            ) : onDelete ? (
              <ToolBox label="컬럼 삭제" onClick={onDelete} glyph={X} variant="delete" />
            ) : null}
          </div>
        ) : null}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, minHeight: 40 }}>{children}</div>
    </section>
  );
}

/** Bordered 24×24 header tool. variant: default | delete (focus-red) | locked (dashed, disabled). */
function ToolBox({ label, onClick, glyph, variant = "default" }) {
  const styles = {
    default: { border: "1px solid var(--line)", color: "var(--muted)", cursor: "pointer", borderStyle: "solid" },
    delete: { border: "1px solid var(--focus-line)", color: "var(--focus)", cursor: "pointer", borderStyle: "solid" },
    locked: { border: "1px dashed var(--line)", color: "var(--border-strong)", cursor: "not-allowed", borderStyle: "dashed" },
  };
  const v = styles[variant] || styles.default;
  return (
    <span
      role={variant === "locked" ? undefined : "button"}
      aria-label={label}
      title={label}
      onClick={variant === "locked" ? undefined : onClick}
      style={{
        width: 24,
        height: 24,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "var(--radius-xs)",
        ...v,
      }}
    >
      <Glyph d={glyph} />
    </span>
  );
}
