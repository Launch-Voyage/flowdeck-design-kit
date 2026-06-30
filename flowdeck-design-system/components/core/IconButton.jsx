import React from "react";

/**
 * Square icon-only button. Used in toolbars, card menus, drawer headers.
 * Keep a visible tooltip/aria-label since there's no text.
 */
export function IconButton({
  children,
  size = "md",
  variant = "ghost",
  disabled = false,
  label,
  style = {},
  ...rest
}) {
  const dims = { sm: 30, md: 36, lg: 44 };
  const d = dims[size] || dims.md;

  const variants = {
    ghost: { background: "transparent", color: "var(--muted)", border: "1px solid transparent" },
    soft: { background: "var(--soft)", color: "var(--body)", border: "1px solid var(--line)" },
    solid: { background: "var(--color-primary)", color: "#fff", border: "1px solid var(--color-primary)" },
  };
  const v = variants[variant] || variants.ghost;

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      className="fd-iconbtn"
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: d,
        height: d,
        borderRadius: "var(--radius-md)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.4 : 1,
        transition: "background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)",
        ...v,
        ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
