import React from "react";

/**
 * Toast — brief feedback, e.g. the 5s Undo after deleting a card, or a
 * completion nudge. Dark ink surface, optional action button.
 */
export function Toast({ message, actionLabel, onAction, tone = "default", style = {} }) {
  const dot = { default: "var(--indigo-400)", success: "var(--success)", danger: "var(--focus)" }[tone];
  return (
    <div
      role="status"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        padding: "12px 16px",
        background: "var(--ink)",
        color: "#fff",
        borderRadius: "var(--radius-md)",
        boxShadow: "var(--shadow-lg)",
        fontFamily: "var(--font-sans)",
        fontSize: 13.5,
        fontWeight: "var(--fw-medium)",
        ...style,
      }}
    >
      <span style={{ display: "inline-flex", alignItems: "center", gap: 9 }}>
        <span style={{ width: 7, height: 7, borderRadius: "50%", background: dot, flex: "none" }} />
        {message}
      </span>
      {actionLabel ? (
        <button
          type="button"
          onClick={onAction}
          style={{
            background: "transparent",
            border: "none",
            color: "var(--indigo-400)",
            fontFamily: "var(--font-sans)",
            fontSize: 13.5,
            fontWeight: "var(--fw-bold)",
            cursor: "pointer",
            padding: 0,
          }}
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
