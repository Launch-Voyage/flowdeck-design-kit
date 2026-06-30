import React from "react";

/**
 * Flowdeck Button — calm, decisive actions.
 * Primary uses Indigo 500; `danger` uses Focus-red for destructive confirms.
 * Focus-red is otherwise reserved for the NOW signal, so use `danger` only
 * in delete/irreversible flows.
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  icon = null,
  iconRight = null,
  block = false,
  disabled = false,
  type = "button",
  style = {},
  ...rest
}) {
  const sizes = {
    sm: { height: 34, padding: "0 14px", font: 13 },
    md: { height: 40, padding: "0 18px", font: 14 },
    lg: { height: 48, padding: "0 24px", font: 15 },
  };
  const s = sizes[size] || sizes.md;

  const variants = {
    primary: {
      background: "var(--color-primary)",
      color: "var(--text-on-primary)",
      border: "1px solid var(--color-primary)",
    },
    secondary: {
      background: "var(--surface-card)",
      color: "var(--ink)",
      border: "1px solid var(--border-strong)",
    },
    ghost: {
      background: "transparent",
      color: "var(--indigo-600)",
      border: "1px solid transparent",
    },
    danger: {
      background: "var(--focus)",
      color: "#fff",
      border: "1px solid var(--focus)",
    },
  };
  const v = variants[variant] || variants.primary;

  return (
    <button
      type={type}
      disabled={disabled}
      className={`fd-btn fd-btn--${variant}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        height: s.height,
        padding: s.padding,
        width: block ? "100%" : "auto",
        fontFamily: "var(--font-sans)",
        fontSize: s.font,
        fontWeight: "var(--fw-semibold)",
        lineHeight: 1,
        letterSpacing: "var(--ls-tight)",
        borderRadius: "var(--radius-md)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.45 : 1,
        transition: "background var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out)",
        whiteSpace: "nowrap",
        ...v,
        ...style,
      }}
      {...rest}
    >
      {icon ? <span style={{ display: "inline-flex" }}>{icon}</span> : null}
      {children}
      {iconRight ? <span style={{ display: "inline-flex" }}>{iconRight}</span> : null}
    </button>
  );
}
