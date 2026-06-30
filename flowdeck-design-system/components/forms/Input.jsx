import React from "react";

/**
 * Text input with optional label, hint, and error.
 * Hairline border; Indigo focus ring. Used in modals, drawers, login.
 */
export function Input({
  label,
  hint,
  error,
  id,
  size = "md",
  style = {},
  ...rest
}) {
  const inputId = id || (label ? `fd-${label.replace(/\s+/g, "-")}` : undefined);
  const h = size === "sm" ? 36 : size === "lg" ? 48 : 42;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, width: "100%" }}>
      {label ? (
        <label
          htmlFor={inputId}
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 13,
            fontWeight: "var(--fw-semibold)",
            color: "var(--ink)",
          }}
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        className="fd-input"
        aria-invalid={!!error}
        style={{
          height: h,
          padding: "0 14px",
          fontFamily: "var(--font-sans)",
          fontSize: 14,
          color: "var(--ink)",
          background: "var(--surface-card)",
          border: `1px solid ${error ? "var(--danger)" : "var(--border-strong)"}`,
          borderRadius: "var(--radius-sm)",
          outline: "none",
          width: "100%",
          transition: "border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)",
          ...style,
        }}
        onFocus={(e) => {
          if (!error) {
            e.target.style.borderColor = "var(--border-focus)";
            e.target.style.boxShadow = "var(--ring-primary-shadow)";
          }
        }}
        onBlur={(e) => {
          e.target.style.borderColor = error ? "var(--danger)" : "var(--border-strong)";
          e.target.style.boxShadow = "none";
        }}
        {...rest}
      />
      {error ? (
        <span style={{ fontSize: 12, color: "var(--danger)", fontFamily: "var(--font-sans)" }}>{error}</span>
      ) : hint ? (
        <span style={{ fontSize: 12, color: "var(--muted)", fontFamily: "var(--font-sans)" }}>{hint}</span>
      ) : null}
    </div>
  );
}
