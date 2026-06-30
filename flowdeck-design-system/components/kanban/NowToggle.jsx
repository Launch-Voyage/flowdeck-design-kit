import React from "react";

/**
 * "지금 집중(◉)" toggle — the signature Flowdeck control. Marks the single NOW
 * task per board; when on it glows Focus-red. Use `compact` ("◉ NOW") on narrow
 * cards, or override copy via `label`/`labelActive`.
 */
export function NowToggle({
  active = false,
  onClick,
  size = "md",
  compact = false,
  label,
  labelActive,
  style = {},
}) {
  const pads = { xs: "3px 8px", sm: "5px 10px", md: "7px 13px" };
  const fonts = { xs: 11, sm: 12, md: 13 };
  const pad = pads[size] || pads.md;
  const fs = fonts[size] || fonts.md;

  const idle = label != null ? label : compact ? "NOW" : "지금 집중";
  const on = labelActive != null ? labelActive : compact ? "NOW" : "지금 집중 중";

  return (
    <button
      type="button"
      aria-pressed={active}
      title={active ? "지금 집중 중" : "지금 집중으로 지정"}
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        padding: pad,
        fontFamily: "var(--font-sans)",
        fontSize: fs,
        fontWeight: "var(--fw-semibold)",
        lineHeight: 1,
        color: active ? "#fff" : "var(--focus)",
        background: active ? "var(--focus)" : "var(--focus-tint)",
        border: `1px solid ${active ? "var(--focus)" : "var(--focus-line)"}`,
        borderRadius: "var(--radius-pill)",
        cursor: "pointer",
        whiteSpace: "nowrap",
        transition: "all var(--dur-fast) var(--ease-out)",
        ...style,
      }}
    >
      <span style={{ fontSize: fs + 1 }}>◉</span>
      {active ? on : idle}
    </button>
  );
}
