import React from "react";

/**
 * Neutral chip / tag — general-purpose label distinct from PriorityLabel.
 * Used for column status (To do / Doing / Done), counts, and metadata.
 * Tones map to the DS palette; "neutral" is the calm default.
 */
export function Chip({ children, tone = "neutral", dot = false, size = "md", style = {} }) {
  const tones = {
    neutral: { bg: "var(--soft)", fg: "var(--body)", bd: "var(--line)" },
    indigo:  { bg: "var(--indigo-50)", fg: "var(--indigo-600)", bd: "transparent" },
    focus:   { bg: "var(--focus-tint)", fg: "var(--focus)", bd: "var(--focus-line)" },
    success: { bg: "var(--success-bg)", fg: "var(--success)", bd: "transparent" },
    danger:  { bg: "var(--danger-bg)", fg: "var(--danger)", bd: "transparent" },
  };
  const t = tones[tone] || tones.neutral;
  const pad = size === "sm" ? "3px 9px" : "4px 11px";
  const fs = size === "sm" ? 12 : 12.5;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: pad,
        fontFamily: "var(--font-sans)",
        fontSize: fs,
        fontWeight: "var(--fw-medium)",
        lineHeight: 1,
        color: t.fg,
        background: t.bg,
        border: `1px solid ${t.bd}`,
        borderRadius: "var(--radius-pill)",
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {dot ? <span style={{ width: 6, height: 6, borderRadius: "50%", background: "currentColor", flex: "none" }} /> : null}
      {children}
    </span>
  );
}
