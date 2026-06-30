import React from "react";

/**
 * Priority label — color + text together (never color alone, for colorblind
 * accessibility). P1 = Focus-red, P2 = Indigo, P3 = Gray, done = green.
 */
export function PriorityLabel({ level = "p2", text, dot = true, style = {} }) {
  const map = {
    p1: { bg: "var(--p1-bg)", fg: "var(--p1-fg)", label: "1순위" },
    p2: { bg: "var(--p2-bg)", fg: "var(--p2-fg)", label: "2순위" },
    p3: { bg: "var(--p3-bg)", fg: "var(--p3-fg)", label: "3순위" },
    done: { bg: "var(--success-bg)", fg: "var(--success)", label: "완료" },
  };
  const m = map[level] || map.p2;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "4px 9px",
        fontFamily: "var(--font-sans)",
        fontSize: 12,
        fontWeight: "var(--fw-semibold)",
        lineHeight: 1,
        color: m.fg,
        background: m.bg,
        borderRadius: "var(--radius-xs)",
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {dot ? (
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "currentColor", flex: "none" }} />
      ) : null}
      {text || m.label}
    </span>
  );
}
