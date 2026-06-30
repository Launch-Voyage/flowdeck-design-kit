import React from "react";

/**
 * Empty state — icon + message + optional CTA. Repeated pattern for empty
 * projects and empty columns. Keep copy short and action-oriented per voice.
 */
export function EmptyState({ icon = null, title, description, action = null, compact = false, style = {} }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: compact ? 6 : 10,
        padding: compact ? "22px 16px" : "44px 24px",
        ...style,
      }}
    >
      {icon ? (
        <div
          style={{
            width: compact ? 40 : 56,
            height: compact ? 40 : 56,
            borderRadius: "var(--radius-xl)",
            background: "var(--soft)",
            border: "1px solid var(--line)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--muted)",
            marginBottom: 4,
          }}
        >
          {icon}
        </div>
      ) : null}
      <div style={{ fontFamily: "var(--font-sans)", fontSize: compact ? 14 : 16, fontWeight: "var(--fw-semibold)", color: "var(--ink)" }}>
        {title}
      </div>
      {description ? (
        <div style={{ fontFamily: "var(--font-sans)", fontSize: compact ? 13 : 14, color: "var(--muted)", lineHeight: 1.5, maxWidth: 320 }}>
          {description}
        </div>
      ) : null}
      {action ? <div style={{ marginTop: 6 }}>{action}</div> : null}
    </div>
  );
}
