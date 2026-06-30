import React from "react";

/** Inline calendar glyph (DS components stay React-only — no CDN icons). */
function CalendarGlyph({ color = "var(--muted)" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block", flex: "none" }}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

/**
 * Due-date picker — a DS-styled wrapper over a native date input with a leading
 * calendar icon. Shows a placeholder when empty; Indigo focus ring on focus.
 */
export function DatePicker({
  value,
  onChange,
  label,
  placeholder = "지정 안 함",
  size = "md",
  disabled = false,
  style = {},
}) {
  const h = size === "sm" ? 36 : size === "lg" ? 48 : 42;
  const [focused, setFocused] = React.useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, width: "100%" }}>
      {label ? (
        <label style={{ fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: "var(--fw-semibold)", color: "var(--ink)" }}>
          {label}
        </label>
      ) : null}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 9,
          height: h,
          padding: "0 14px",
          background: "var(--surface-card)",
          border: `1px solid ${focused ? "var(--border-focus)" : "var(--border-strong)"}`,
          borderRadius: "var(--radius-sm)",
          boxShadow: focused ? "var(--ring-primary-shadow)" : "none",
          opacity: disabled ? 0.5 : 1,
          transition: "border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)",
          ...style,
        }}
      >
        <CalendarGlyph color={value ? "var(--indigo-500)" : "var(--muted)"} />
        <input
          type="date"
          value={value || ""}
          disabled={disabled}
          onChange={(e) => onChange && onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          data-empty={!value}
          style={{
            border: "none",
            outline: "none",
            background: "transparent",
            fontFamily: "var(--font-sans)",
            fontSize: 14,
            color: value ? "var(--ink)" : "var(--muted)",
            flex: 1,
            width: "100%",
          }}
        />
      </div>
    </div>
  );
}
