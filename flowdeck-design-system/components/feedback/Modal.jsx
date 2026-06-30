import React from "react";

/**
 * Centered modal dialog with backdrop dim. Used for "할 일 추가" and the
 * delete-confirm flow. `tone="danger"` tints the header icon for destructive
 * confirms. Children are the body; pass `footer` for the action row.
 */
export function Modal({
  open = true,
  onClose,
  title,
  subtitle,
  icon = null,
  tone = "default",
  footer = null,
  width = 460,
  children,
}) {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(22, 24, 29, 0.42)",
        backdropFilter: "blur(2px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        zIndex: 100,
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        style={{
          width,
          maxWidth: "100%",
          background: "var(--surface-card)",
          borderRadius: "var(--radius-xl)",
          boxShadow: "var(--shadow-modal)",
          overflow: "hidden",
        }}
      >
        <div style={{ padding: "22px 24px 0", display: "flex", gap: 14, alignItems: "flex-start" }}>
          {icon ? (
            <div
              style={{
                width: 40,
                height: 40,
                flex: "none",
                borderRadius: "var(--radius-md)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: tone === "danger" ? "var(--danger-bg)" : "var(--indigo-50)",
                color: tone === "danger" ? "var(--danger)" : "var(--indigo-600)",
              }}
            >
              {icon}
            </div>
          ) : null}
          <div style={{ flex: 1 }}>
            {title ? (
              <h3 style={{ fontSize: 18, fontWeight: "var(--fw-bold)", color: "var(--ink)", letterSpacing: "var(--ls-heading)", margin: 0 }}>
                {title}
              </h3>
            ) : null}
            {subtitle ? (
              <p style={{ fontSize: 13.5, color: "var(--muted)", marginTop: 4, fontFamily: "var(--font-sans)" }}>{subtitle}</p>
            ) : null}
          </div>
        </div>
        <div style={{ padding: "18px 24px", fontFamily: "var(--font-sans)", fontSize: 14, color: "var(--body)" }}>{children}</div>
        {footer ? (
          <div style={{ padding: "0 24px 22px", display: "flex", justifyContent: "flex-end", gap: 10 }}>{footer}</div>
        ) : null}
      </div>
    </div>
  );
}
