import React from "react";

/**
 * Segmented control — used for priority selection (P1/P2/P3) in the add modal
 * and task drawer. Selected P1 segment glows Focus-red to echo the NOW signal.
 */
export function SegmentedControl({ options, value, onChange, style = {} }) {
  return (
    <div
      role="radiogroup"
      style={{
        display: "inline-flex",
        padding: 3,
        gap: 3,
        background: "var(--soft)",
        border: "1px solid var(--line)",
        borderRadius: "var(--radius-md)",
        ...style,
      }}
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        const accent = opt.tone === "focus";
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange && onChange(opt.value)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 16px",
              fontFamily: "var(--font-sans)",
              fontSize: 13,
              fontWeight: "var(--fw-semibold)",
              color: selected ? (accent ? "#fff" : "var(--ink)") : "var(--muted)",
              background: selected ? (accent ? "var(--focus)" : "var(--surface-card)") : "transparent",
              border: "none",
              borderRadius: "var(--radius-sm)",
              whiteSpace: "nowrap",
              boxShadow: selected ? "var(--shadow-xs)" : "none",
              cursor: "pointer",
              transition: "all var(--dur-fast) var(--ease-out)",
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
