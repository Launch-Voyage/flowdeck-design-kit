import React from "react";

/**
 * Toggle switch — settings (dark mode, dimming) and boolean options.
 * Calm Indigo "on" state, no bounce.
 */
export function Switch({ checked = false, onChange, disabled = false, label, id }) {
  const switchId = id || (label ? `fd-sw-${label.replace(/\s+/g, "-")}` : undefined);
  const control = (
    <button
      type="button"
      role="switch"
      id={switchId}
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange && onChange(!checked)}
      style={{
        position: "relative",
        width: 42,
        height: 24,
        flex: "none",
        borderRadius: "var(--radius-pill)",
        border: "none",
        background: checked ? "var(--color-primary)" : "var(--border-strong)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "background var(--dur-base) var(--ease-out)",
        padding: 0,
      }}
    >
      <span
        style={{
          position: "absolute",
          top: 3,
          left: checked ? 21 : 3,
          width: 18,
          height: 18,
          borderRadius: "50%",
          background: "#fff",
          boxShadow: "var(--shadow-sm)",
          transition: "left var(--dur-base) var(--ease-out)",
        }}
      />
    </button>
  );

  if (!label) return control;
  return (
    <label htmlFor={switchId} style={{ display: "inline-flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
      {control}
      <span style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: "var(--ink)" }}>{label}</span>
    </label>
  );
}
