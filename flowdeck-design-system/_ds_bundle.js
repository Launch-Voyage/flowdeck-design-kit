/* @ds-bundle: {"format":3,"namespace":"FlowdeckDesignSystem_42881e","components":[{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Chip","sourcePath":"components/data/Chip.jsx"},{"name":"PriorityLabel","sourcePath":"components/data/PriorityLabel.jsx"},{"name":"EmptyState","sourcePath":"components/feedback/EmptyState.jsx"},{"name":"Modal","sourcePath":"components/feedback/Modal.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"DatePicker","sourcePath":"components/forms/DatePicker.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"SegmentedControl","sourcePath":"components/forms/SegmentedControl.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Column","sourcePath":"components/kanban/Column.jsx"},{"name":"NowToggle","sourcePath":"components/kanban/NowToggle.jsx"},{"name":"TaskCard","sourcePath":"components/kanban/TaskCard.jsx"}],"sourceHashes":{"components/core/Button.jsx":"2d511406e0a9","components/core/IconButton.jsx":"c4d3aed3a5d9","components/data/Chip.jsx":"f8b8acb63c8d","components/data/PriorityLabel.jsx":"fe19fd0e0155","components/feedback/EmptyState.jsx":"f1503a14d8bb","components/feedback/Modal.jsx":"cc209b7ca9a6","components/feedback/Toast.jsx":"89fb2a943de4","components/forms/DatePicker.jsx":"4274fec07c5d","components/forms/Input.jsx":"5cdd9d836f74","components/forms/SegmentedControl.jsx":"d303e3ff78fd","components/forms/Switch.jsx":"fd4ab60aef6e","components/kanban/Column.jsx":"72b93097ff2c","components/kanban/NowToggle.jsx":"580724c5f25c","components/kanban/TaskCard.jsx":"456dbef25957","ui_kits/flowdeck-app/AddTaskModal.jsx":"43daa6f6aabe","ui_kits/flowdeck-app/App.jsx":"cff6e328e6c0","ui_kits/flowdeck-app/Board.jsx":"4c22fe2918ee","ui_kits/flowdeck-app/DeleteConfirm.jsx":"f2ff893b02de","ui_kits/flowdeck-app/Icons.jsx":"3774f68f3975","ui_kits/flowdeck-app/Login.jsx":"e4eb7cb8f5bc","ui_kits/flowdeck-app/ProjectHub.jsx":"38b9579a168f","ui_kits/flowdeck-app/TaskDrawer.jsx":"897fe6aeb609","ui_kits/flowdeck-app/data.js":"0c5e20b2b019"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.FlowdeckDesignSystem_42881e = window.FlowdeckDesignSystem_42881e || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Flowdeck Button — calm, decisive actions.
 * Primary uses Indigo 500; `danger` uses Focus-red for destructive confirms.
 * Focus-red is otherwise reserved for the NOW signal, so use `danger` only
 * in delete/irreversible flows.
 */
function Button({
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
    sm: {
      height: 34,
      padding: "0 14px",
      font: 13
    },
    md: {
      height: 40,
      padding: "0 18px",
      font: 14
    },
    lg: {
      height: 48,
      padding: "0 24px",
      font: 15
    }
  };
  const s = sizes[size] || sizes.md;
  const variants = {
    primary: {
      background: "var(--color-primary)",
      color: "var(--text-on-primary)",
      border: "1px solid var(--color-primary)"
    },
    secondary: {
      background: "var(--surface-card)",
      color: "var(--ink)",
      border: "1px solid var(--border-strong)"
    },
    ghost: {
      background: "transparent",
      color: "var(--indigo-600)",
      border: "1px solid transparent"
    },
    danger: {
      background: "var(--focus)",
      color: "#fff",
      border: "1px solid var(--focus)"
    }
  };
  const v = variants[variant] || variants.primary;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    className: `fd-btn fd-btn--${variant}`,
    style: {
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
      ...style
    }
  }, rest), icon ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex"
    }
  }, icon) : null, children, iconRight ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex"
    }
  }, iconRight) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Square icon-only button. Used in toolbars, card menus, drawer headers.
 * Keep a visible tooltip/aria-label since there's no text.
 */
function IconButton({
  children,
  size = "md",
  variant = "ghost",
  disabled = false,
  label,
  style = {},
  ...rest
}) {
  const dims = {
    sm: 30,
    md: 36,
    lg: 44
  };
  const d = dims[size] || dims.md;
  const variants = {
    ghost: {
      background: "transparent",
      color: "var(--muted)",
      border: "1px solid transparent"
    },
    soft: {
      background: "var(--soft)",
      color: "var(--body)",
      border: "1px solid var(--line)"
    },
    solid: {
      background: "var(--color-primary)",
      color: "#fff",
      border: "1px solid var(--color-primary)"
    }
  };
  const v = variants[variant] || variants.ghost;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    title: label,
    disabled: disabled,
    className: "fd-iconbtn",
    style: {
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
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/data/Chip.jsx
try { (() => {
/**
 * Neutral chip / tag — general-purpose label distinct from PriorityLabel.
 * Used for column status (To do / Doing / Done), counts, and metadata.
 * Tones map to the DS palette; "neutral" is the calm default.
 */
function Chip({
  children,
  tone = "neutral",
  dot = false,
  size = "md",
  style = {}
}) {
  const tones = {
    neutral: {
      bg: "var(--soft)",
      fg: "var(--body)",
      bd: "var(--line)"
    },
    indigo: {
      bg: "var(--indigo-50)",
      fg: "var(--indigo-600)",
      bd: "transparent"
    },
    focus: {
      bg: "var(--focus-tint)",
      fg: "var(--focus)",
      bd: "var(--focus-line)"
    },
    success: {
      bg: "var(--success-bg)",
      fg: "var(--success)",
      bd: "transparent"
    },
    danger: {
      bg: "var(--danger-bg)",
      fg: "var(--danger)",
      bd: "transparent"
    }
  };
  const t = tones[tone] || tones.neutral;
  const pad = size === "sm" ? "3px 9px" : "4px 11px";
  const fs = size === "sm" ? 12 : 12.5;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      padding: pad,
      fontFamily: "var(--font-sans)",
      fontSize: fs,
      fontWeight: "var(--fw-medium)",
      lineHeight: 1,
      color: t.fg,
      background: t.bg,
      border: `1px solid ${t.bd}`,
      borderRadius: "var(--radius-pill)",
      whiteSpace: "nowrap",
      ...style
    }
  }, dot ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: "50%",
      background: "currentColor",
      flex: "none"
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Chip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Chip.jsx", error: String((e && e.message) || e) }); }

// components/data/PriorityLabel.jsx
try { (() => {
/**
 * Priority label — color + text together (never color alone, for colorblind
 * accessibility). P1 = Focus-red, P2 = Indigo, P3 = Gray, done = green.
 */
function PriorityLabel({
  level = "p2",
  text,
  dot = true,
  style = {}
}) {
  const map = {
    p1: {
      bg: "var(--p1-bg)",
      fg: "var(--p1-fg)",
      label: "1순위"
    },
    p2: {
      bg: "var(--p2-bg)",
      fg: "var(--p2-fg)",
      label: "2순위"
    },
    p3: {
      bg: "var(--p3-bg)",
      fg: "var(--p3-fg)",
      label: "3순위"
    },
    done: {
      bg: "var(--success-bg)",
      fg: "var(--success)",
      label: "완료"
    }
  };
  const m = map[level] || map.p2;
  return /*#__PURE__*/React.createElement("span", {
    style: {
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
      ...style
    }
  }, dot ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: "50%",
      background: "currentColor",
      flex: "none"
    }
  }) : null, text || m.label);
}
Object.assign(__ds_scope, { PriorityLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/PriorityLabel.jsx", error: String((e && e.message) || e) }); }

// components/feedback/EmptyState.jsx
try { (() => {
/**
 * Empty state — icon + message + optional CTA. Repeated pattern for empty
 * projects and empty columns. Keep copy short and action-oriented per voice.
 */
function EmptyState({
  icon = null,
  title,
  description,
  action = null,
  compact = false,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      gap: compact ? 6 : 10,
      padding: compact ? "22px 16px" : "44px 24px",
      ...style
    }
  }, icon ? /*#__PURE__*/React.createElement("div", {
    style: {
      width: compact ? 40 : 56,
      height: compact ? 40 : 56,
      borderRadius: "var(--radius-xl)",
      background: "var(--soft)",
      border: "1px solid var(--line)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--muted)",
      marginBottom: 4
    }
  }, icon) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: compact ? 14 : 16,
      fontWeight: "var(--fw-semibold)",
      color: "var(--ink)"
    }
  }, title), description ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: compact ? 13 : 14,
      color: "var(--muted)",
      lineHeight: 1.5,
      maxWidth: 320
    }
  }, description) : null, action ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6
    }
  }, action) : null);
}
Object.assign(__ds_scope, { EmptyState });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/EmptyState.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Modal.jsx
try { (() => {
/**
 * Centered modal dialog with backdrop dim. Used for "할 일 추가" and the
 * delete-confirm flow. `tone="danger"` tints the header icon for destructive
 * confirms. Children are the body; pass `footer` for the action row.
 */
function Modal({
  open = true,
  onClose,
  title,
  subtitle,
  icon = null,
  tone = "default",
  footer = null,
  width = 460,
  children
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(22, 24, 29, 0.42)",
      backdropFilter: "blur(2px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
      zIndex: 100
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    onClick: e => e.stopPropagation(),
    style: {
      width,
      maxWidth: "100%",
      background: "var(--surface-card)",
      borderRadius: "var(--radius-xl)",
      boxShadow: "var(--shadow-modal)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "22px 24px 0",
      display: "flex",
      gap: 14,
      alignItems: "flex-start"
    }
  }, icon ? /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      flex: "none",
      borderRadius: "var(--radius-md)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: tone === "danger" ? "var(--danger-bg)" : "var(--indigo-50)",
      color: tone === "danger" ? "var(--danger)" : "var(--indigo-600)"
    }
  }, icon) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, title ? /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 18,
      fontWeight: "var(--fw-bold)",
      color: "var(--ink)",
      letterSpacing: "var(--ls-heading)",
      margin: 0
    }
  }, title) : null, subtitle ? /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: "var(--muted)",
      marginTop: 4,
      fontFamily: "var(--font-sans)"
    }
  }, subtitle) : null)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "18px 24px",
      fontFamily: "var(--font-sans)",
      fontSize: 14,
      color: "var(--body)"
    }
  }, children), footer ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 24px 22px",
      display: "flex",
      justifyContent: "flex-end",
      gap: 10
    }
  }, footer) : null));
}
Object.assign(__ds_scope, { Modal });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Modal.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
/**
 * Toast — brief feedback, e.g. the 5s Undo after deleting a card, or a
 * completion nudge. Dark ink surface, optional action button.
 */
function Toast({
  message,
  actionLabel,
  onAction,
  tone = "default",
  style = {}
}) {
  const dot = {
    default: "var(--indigo-400)",
    success: "var(--success)",
    danger: "var(--focus)"
  }[tone];
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 14,
      padding: "12px 16px",
      background: "var(--ink)",
      color: "#fff",
      borderRadius: "var(--radius-md)",
      boxShadow: "var(--shadow-lg)",
      fontFamily: "var(--font-sans)",
      fontSize: 13.5,
      fontWeight: "var(--fw-medium)",
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 9
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: "50%",
      background: dot,
      flex: "none"
    }
  }), message), actionLabel ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onAction,
    style: {
      background: "transparent",
      border: "none",
      color: "var(--indigo-400)",
      fontFamily: "var(--font-sans)",
      fontSize: 13.5,
      fontWeight: "var(--fw-bold)",
      cursor: "pointer",
      padding: 0
    }
  }, actionLabel) : null);
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/forms/DatePicker.jsx
try { (() => {
/** Inline calendar glyph (DS components stay React-only — no CDN icons). */
function CalendarGlyph({
  color = "var(--muted)"
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    style: {
      display: "block",
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "4",
    width: "18",
    height: "18",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 2v4M8 2v4M3 10h18"
  }));
}

/**
 * Due-date picker — a DS-styled wrapper over a native date input with a leading
 * calendar icon. Shows a placeholder when empty; Indigo focus ring on focus.
 */
function DatePicker({
  value,
  onChange,
  label,
  placeholder = "지정 안 함",
  size = "md",
  disabled = false,
  style = {}
}) {
  const h = size === "sm" ? 36 : size === "lg" ? 48 : 42;
  const [focused, setFocused] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      width: "100%"
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: 13,
      fontWeight: "var(--fw-semibold)",
      color: "var(--ink)"
    }
  }, label) : null, /*#__PURE__*/React.createElement("div", {
    style: {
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
      ...style
    }
  }, /*#__PURE__*/React.createElement(CalendarGlyph, {
    color: value ? "var(--indigo-500)" : "var(--muted)"
  }), /*#__PURE__*/React.createElement("input", {
    type: "date",
    value: value || "",
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.value),
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    "data-empty": !value,
    style: {
      border: "none",
      outline: "none",
      background: "transparent",
      fontFamily: "var(--font-sans)",
      fontSize: 14,
      color: value ? "var(--ink)" : "var(--muted)",
      flex: 1,
      width: "100%"
    }
  })));
}
Object.assign(__ds_scope, { DatePicker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/DatePicker.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Text input with optional label, hint, and error.
 * Hairline border; Indigo focus ring. Used in modals, drawers, login.
 */
function Input({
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
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      width: "100%"
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: 13,
      fontWeight: "var(--fw-semibold)",
      color: "var(--ink)"
    }
  }, label) : null, /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    className: "fd-input",
    "aria-invalid": !!error,
    style: {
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
      ...style
    },
    onFocus: e => {
      if (!error) {
        e.target.style.borderColor = "var(--border-focus)";
        e.target.style.boxShadow = "var(--ring-primary-shadow)";
      }
    },
    onBlur: e => {
      e.target.style.borderColor = error ? "var(--danger)" : "var(--border-strong)";
      e.target.style.boxShadow = "none";
    }
  }, rest)), error ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: "var(--danger)",
      fontFamily: "var(--font-sans)"
    }
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: "var(--muted)",
      fontFamily: "var(--font-sans)"
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/SegmentedControl.jsx
try { (() => {
/**
 * Segmented control — used for priority selection (P1/P2/P3) in the add modal
 * and task drawer. Selected P1 segment glows Focus-red to echo the NOW signal.
 */
function SegmentedControl({
  options,
  value,
  onChange,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    role: "radiogroup",
    style: {
      display: "inline-flex",
      padding: 3,
      gap: 3,
      background: "var(--soft)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-md)",
      ...style
    }
  }, options.map(opt => {
    const selected = opt.value === value;
    const accent = opt.tone === "focus";
    return /*#__PURE__*/React.createElement("button", {
      key: opt.value,
      type: "button",
      role: "radio",
      "aria-checked": selected,
      onClick: () => onChange && onChange(opt.value),
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "7px 16px",
        fontFamily: "var(--font-sans)",
        fontSize: 13,
        fontWeight: "var(--fw-semibold)",
        color: selected ? accent ? "#fff" : "var(--ink)" : "var(--muted)",
        background: selected ? accent ? "var(--focus)" : "var(--surface-card)" : "transparent",
        border: "none",
        borderRadius: "var(--radius-sm)",
        whiteSpace: "nowrap",
        boxShadow: selected ? "var(--shadow-xs)" : "none",
        cursor: "pointer",
        transition: "all var(--dur-fast) var(--ease-out)"
      }
    }, opt.label);
  }));
}
Object.assign(__ds_scope, { SegmentedControl });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SegmentedControl.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
/**
 * Toggle switch — settings (dark mode, dimming) and boolean options.
 * Calm Indigo "on" state, no bounce.
 */
function Switch({
  checked = false,
  onChange,
  disabled = false,
  label,
  id
}) {
  const switchId = id || (label ? `fd-sw-${label.replace(/\s+/g, "-")}` : undefined);
  const control = /*#__PURE__*/React.createElement("button", {
    type: "button",
    role: "switch",
    id: switchId,
    "aria-checked": checked,
    disabled: disabled,
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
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
      padding: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 3,
      left: checked ? 21 : 3,
      width: 18,
      height: 18,
      borderRadius: "50%",
      background: "#fff",
      boxShadow: "var(--shadow-sm)",
      transition: "left var(--dur-base) var(--ease-out)"
    }
  }));
  if (!label) return control;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: switchId,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      cursor: "pointer"
    }
  }, control, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: 14,
      color: "var(--ink)"
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/kanban/Column.jsx
try { (() => {
function Glyph({
  d,
  size = 13
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    style: {
      display: "block"
    }
  }, d);
}
const PENCIL = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
  d: "M12 20h9"
}), /*#__PURE__*/React.createElement("path", {
  d: "M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"
}));
const X = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
  d: "M18 6 6 18"
}), /*#__PURE__*/React.createElement("path", {
  d: "M6 6l12 12"
}));
const PLUS = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
  d: "M12 5v14M5 12h14"
}));

/**
 * Kanban column — header (title, count, rename, delete) + a card drop zone.
 * Header tools match the Flowdeck board: a bordered pencil (rename) and a
 * Focus-red bordered ✕ (delete). A `locked` column shows a dashed, disabled ✕
 * instead. Drop target uses the --drop-ring token. Pass cards as children.
 */
function Column({
  title,
  count,
  isDropTarget = false,
  locked = false,
  lockedHint = "삭제할 수 없어요 — NOW 표시에 필요",
  showTools = true,
  onRename,
  onDelete,
  onAddCard,
  onDragOver,
  onDragLeave,
  onDrop,
  children,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("section", {
    onDragOver: onDragOver,
    onDragLeave: onDragLeave,
    onDrop: onDrop,
    style: {
      background: isDropTarget ? "var(--drop-bg)" : "var(--surface-card)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-lg)",
      padding: 14,
      boxShadow: isDropTarget ? "var(--drop-ring)" : "none",
      transition: "background var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)",
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 8,
      marginBottom: 14,
      minHeight: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: "var(--fw-bold)",
      letterSpacing: "0.05em",
      textTransform: "uppercase",
      color: "var(--muted)"
    }
  }, title), typeof count === "number" ? /*#__PURE__*/React.createElement(__ds_scope.Chip, {
    size: "sm"
  }, count) : null), showTools ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 4
    }
  }, onAddCard ? /*#__PURE__*/React.createElement(ToolBox, {
    label: "\uCE74\uB4DC \uCD94\uAC00",
    onClick: onAddCard,
    glyph: PLUS
  }) : null, onRename ? /*#__PURE__*/React.createElement(ToolBox, {
    label: "\uC774\uB984 \uBCC0\uACBD",
    onClick: onRename,
    glyph: PENCIL
  }) : null, locked ? /*#__PURE__*/React.createElement(ToolBox, {
    label: lockedHint,
    glyph: X,
    variant: "locked"
  }) : onDelete ? /*#__PURE__*/React.createElement(ToolBox, {
    label: "\uCEEC\uB7FC \uC0AD\uC81C",
    onClick: onDelete,
    glyph: X,
    variant: "delete"
  }) : null) : null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10,
      minHeight: 40
    }
  }, children));
}

/** Bordered 24×24 header tool. variant: default | delete (focus-red) | locked (dashed, disabled). */
function ToolBox({
  label,
  onClick,
  glyph,
  variant = "default"
}) {
  const styles = {
    default: {
      border: "1px solid var(--line)",
      color: "var(--muted)",
      cursor: "pointer",
      borderStyle: "solid"
    },
    delete: {
      border: "1px solid var(--focus-line)",
      color: "var(--focus)",
      cursor: "pointer",
      borderStyle: "solid"
    },
    locked: {
      border: "1px dashed var(--line)",
      color: "var(--border-strong)",
      cursor: "not-allowed",
      borderStyle: "dashed"
    }
  };
  const v = styles[variant] || styles.default;
  return /*#__PURE__*/React.createElement("span", {
    role: variant === "locked" ? undefined : "button",
    "aria-label": label,
    title: label,
    onClick: variant === "locked" ? undefined : onClick,
    style: {
      width: 24,
      height: 24,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "var(--radius-xs)",
      ...v
    }
  }, /*#__PURE__*/React.createElement(Glyph, {
    d: glyph
  }));
}
Object.assign(__ds_scope, { Column });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kanban/Column.jsx", error: String((e && e.message) || e) }); }

// components/kanban/NowToggle.jsx
try { (() => {
/**
 * "지금 집중(◉)" toggle — the signature Flowdeck control. Marks the single NOW
 * task per board; when on it glows Focus-red. Use `compact` ("◉ NOW") on narrow
 * cards, or override copy via `label`/`labelActive`.
 */
function NowToggle({
  active = false,
  onClick,
  size = "md",
  compact = false,
  label,
  labelActive,
  style = {}
}) {
  const pads = {
    xs: "3px 8px",
    sm: "5px 10px",
    md: "7px 13px"
  };
  const fonts = {
    xs: 11,
    sm: 12,
    md: 13
  };
  const pad = pads[size] || pads.md;
  const fs = fonts[size] || fonts.md;
  const idle = label != null ? label : compact ? "NOW" : "지금 집중";
  const on = labelActive != null ? labelActive : compact ? "NOW" : "지금 집중 중";
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-pressed": active,
    title: active ? "지금 집중 중" : "지금 집중으로 지정",
    onClick: onClick,
    style: {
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
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: fs + 1
    }
  }, "\u25C9"), active ? on : idle);
}
Object.assign(__ds_scope, { NowToggle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kanban/NowToggle.jsx", error: String((e && e.message) || e) }); }

// components/kanban/TaskCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Default note glyph — an inline note icon (replaces the old ✎ per DS update D2). */
function NoteGlyph() {
  return /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    style: {
      display: "block"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M14 3v4a1 1 0 0 0 1 1h4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5 3h9l5 5v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 13h6M9 17h4"
  }));
}

/** Static in-card NOW chip — the default NOW indicator, sits in the meta row. */
function NowChip() {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 5,
      padding: "5px 10px",
      fontFamily: "var(--font-sans)",
      fontSize: 12,
      fontWeight: "var(--fw-semibold)",
      lineHeight: 1,
      color: "#fff",
      background: "var(--focus)",
      border: "1px solid var(--focus)",
      borderRadius: "var(--radius-pill)",
      whiteSpace: "nowrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13
    }
  }, "\u25C9"), " NOW");
}

/**
 * Kanban task card. The NOW card per board gets a Focus-red border + glow, and
 * the NOW signal shows as an in-card "◉ NOW" chip in the meta row (matching the
 * Flowdeck board). Pass an interactive `actions` node (e.g. <NowToggle compact>)
 * to make it toggleable; set `showNowBadge` for the legacy floating badge instead.
 */
function TaskCard({
  title,
  priority = "p2",
  priorityText,
  due,
  hasNote = false,
  noteIcon,
  isNow = false,
  showNowBadge = false,
  dimmed = false,
  dim,
  dimStrength = 0.5,
  actions = null,
  footer = null,
  draggable = false,
  dragging = false,
  onClick,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
  style = {},
  ...rest
}) {
  // `dim` (new) takes precedence; falls back to legacy `dimmed && !isNow`.
  const isDim = dim != null ? dim : dimmed && !isNow;
  // NOW slot in the meta row: explicit actions > legacy footer > auto chip when NOW.
  const nowSlot = actions || footer || (isNow && !showNowBadge ? /*#__PURE__*/React.createElement(NowChip, null) : null);
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    className: "fd-taskcard",
    draggable: draggable,
    onDragStart: onDragStart,
    onDragEnd: onDragEnd,
    onDragOver: onDragOver,
    onDrop: onDrop,
    style: {
      position: "relative",
      background: "var(--surface-card)",
      border: isNow ? "2px solid var(--focus)" : "1px solid var(--line)",
      borderRadius: "var(--radius-sm)",
      padding: isNow ? 13 : 14,
      boxShadow: dragging ? "var(--shadow-lg)" : isNow ? "var(--shadow-now)" : "var(--shadow-xs)",
      opacity: isDim ? dimStrength : 1,
      transform: dragging ? "rotate(1.5deg) scale(1.02)" : "none",
      cursor: draggable ? dragging ? "grabbing" : "grab" : onClick ? "pointer" : "default",
      transition: "box-shadow var(--dur-base) var(--ease-out), opacity var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out), transform var(--dur-fast) var(--ease-out)",
      ...style
    }
  }, rest), isNow && showNowBadge ? /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: -10,
      right: 12,
      fontFamily: "var(--font-sans)",
      fontSize: 10,
      fontWeight: "var(--fw-extrabold)",
      letterSpacing: "0.08em",
      color: "#fff",
      background: "var(--focus)",
      padding: "2px 9px",
      borderRadius: "var(--radius-pill)"
    }
  }, "NOW") : null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontFamily: "var(--font-sans)",
      fontSize: 13.5,
      fontWeight: "var(--fw-semibold)",
      lineHeight: 1.4,
      color: "var(--ink)"
    }
  }, title), hasNote ? /*#__PURE__*/React.createElement("span", {
    "aria-label": "\uBA54\uBAA8 \uC788\uC74C",
    title: "\uBA54\uBAA8",
    style: {
      display: "inline-flex",
      flex: "none",
      marginTop: 1,
      color: "var(--muted)"
    }
  }, noteIcon || /*#__PURE__*/React.createElement(NoteGlyph, null)) : null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.PriorityLabel, {
    level: priority,
    text: priorityText
  }), due ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: "var(--muted)",
      fontFamily: "var(--font-sans)",
      fontVariantNumeric: "tabular-nums"
    }
  }, due) : null, nowSlot ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto",
      display: "inline-flex"
    }
  }, nowSlot) : null));
}
Object.assign(__ds_scope, { TaskCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kanban/TaskCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/flowdeck-app/AddTaskModal.jsx
try { (() => {
// S5 — 할 일 추가 모달
(function () {
  const DS = window.FlowdeckDesignSystem_42881e;
  function AddTaskModal({
    project,
    onClose,
    onAdd
  }) {
    const {
      Input,
      SegmentedControl,
      Button
    } = DS;
    const Icon = window.FDIcon;
    const [title, setTitle] = React.useState("");
    const [priority, setPriority] = React.useState("p2");
    const [col, setCol] = React.useState("todo");
    const [keepOpen, setKeepOpen] = React.useState(false);
    const inputRef = React.useRef(null);
    React.useEffect(() => {
      inputRef.current && inputRef.current.focus();
    }, []);
    function submit() {
      if (!title.trim()) return;
      onAdd({
        title: title.trim(),
        priority,
        col
      });
      if (keepOpen) {
        setTitle("");
        inputRef.current && inputRef.current.focus();
      } else onClose();
    }
    return /*#__PURE__*/React.createElement("div", {
      onClick: onClose,
      style: overlay
    }, /*#__PURE__*/React.createElement("div", {
      role: "dialog",
      "aria-modal": "true",
      onClick: e => e.stopPropagation(),
      style: {
        ...sheet,
        width: 480
      },
      onKeyDown: e => {
        if (e.key === "Enter") submit();
        if (e.key === "Escape") onClose();
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: head
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
      style: h3
    }, "\uD560 \uC77C \uCD94\uAC00"), /*#__PURE__*/React.createElement("div", {
      style: projTag
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: project.color
      }
    }), " ", project.name)), /*#__PURE__*/React.createElement("button", {
      onClick: onClose,
      style: xBtn,
      "aria-label": "\uB2EB\uAE30"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "X",
      size: 18
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 18,
        padding: "20px 24px"
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      style: lbl
    }, "\uC81C\uBAA9"), /*#__PURE__*/React.createElement("input", {
      ref: inputRef,
      value: title,
      onChange: e => setTitle(e.target.value),
      placeholder: "\uD560 \uC77C\uC744 \uC785\uB825\uD558\uC138\uC694",
      style: field
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      style: lbl
    }, "\uC6B0\uC120\uC21C\uC704 ", /*#__PURE__*/React.createElement("span", {
      style: hint
    }, "1 \xB7 2 \xB7 3")), /*#__PURE__*/React.createElement(SegmentedControl, {
      value: priority,
      onChange: setPriority,
      options: [{
        value: "p1",
        label: "1순위",
        tone: "focus"
      }, {
        value: "p2",
        label: "2순위"
      }, {
        value: "p3",
        label: "3순위"
      }]
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      style: lbl
    }, "\uCEEC\uB7FC"), /*#__PURE__*/React.createElement(SegmentedControl, {
      value: col,
      onChange: setCol,
      options: [{
        value: "todo",
        label: "To do"
      }, {
        value: "doing",
        label: "Doing"
      }, {
        value: "done",
        label: "Done"
      }]
    }))), /*#__PURE__*/React.createElement("div", {
      style: foot
    }, /*#__PURE__*/React.createElement("label", {
      style: keepRow
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      checked: keepOpen,
      onChange: e => setKeepOpen(e.target.checked),
      style: {
        accentColor: "var(--indigo-500)"
      }
    }), "\uCD94\uAC00 \uD6C4 \uACC4\uC18D"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      onClick: onClose
    }, "\uCDE8\uC18C"), /*#__PURE__*/React.createElement(Button, {
      onClick: submit,
      disabled: !title.trim()
    }, "\uCD94\uAC00")))));
  }
  const overlay = {
    position: "fixed",
    inset: 0,
    background: "rgba(22,24,29,.42)",
    backdropFilter: "blur(2px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    zIndex: 100
  };
  const sheet = {
    background: "#fff",
    borderRadius: "var(--radius-xl)",
    boxShadow: "var(--shadow-modal)",
    overflow: "hidden",
    maxWidth: "100%"
  };
  const head = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: "22px 24px 0"
  };
  const h3 = {
    fontSize: 19,
    fontWeight: 700,
    color: "var(--ink)",
    letterSpacing: "-.02em",
    margin: 0
  };
  const projTag = {
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    marginTop: 7,
    fontSize: 13,
    color: "var(--muted)",
    fontWeight: 500
  };
  const xBtn = {
    width: 34,
    height: 34,
    border: "none",
    background: "transparent",
    color: "var(--muted)",
    borderRadius: "var(--radius-md)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  };
  const lbl = {
    display: "block",
    fontSize: 13,
    fontWeight: 600,
    color: "var(--ink)",
    marginBottom: 8
  };
  const hint = {
    fontWeight: 500,
    color: "var(--muted)",
    marginLeft: 6,
    fontSize: 12
  };
  const field = {
    height: 44,
    width: "100%",
    padding: "0 14px",
    fontFamily: "var(--font-sans)",
    fontSize: 15,
    color: "var(--ink)",
    background: "#fff",
    border: "1px solid var(--border-strong)",
    borderRadius: "var(--radius-sm)",
    outline: "none"
  };
  const foot = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 24px",
    borderTop: "1px solid var(--line)",
    background: "var(--soft)"
  };
  const keepRow = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    fontSize: 13,
    color: "var(--body)",
    cursor: "pointer",
    fontWeight: 500
  };
  window.FDAddTaskModal = AddTaskModal;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/flowdeck-app/AddTaskModal.jsx", error: String((e && e.message) || e) }); }

// ui_kits/flowdeck-app/App.jsx
try { (() => {
// Flowdeck app — orchestrator. Manages navigation, task state, modals, toast.
(function () {
  const DS = window.FlowdeckDesignSystem_42881e;
  let _id = 1000;
  const uid = () => "t" + ++_id;
  function App() {
    const Icon = window.FDIcon;
    const {
      Button
    } = DS;
    const [screen, setScreen] = React.useState("hub"); // login | onboard | hub | board
    const [projects, setProjects] = React.useState(window.FD_DATA.projects);
    const [allTasks, setAllTasks] = React.useState(window.FD_DATA.tasks);
    const [selectedId, setSelectedId] = React.useState("p1");
    const [addOpen, setAddOpen] = React.useState(false);
    const [drawerId, setDrawerId] = React.useState(null);
    const [del, setDel] = React.useState(null); // {kind, id, name, count}
    const [toast, setToast] = React.useState(null);
    const [doneToday, setDoneToday] = React.useState(1);
    const tasksOf = pid => allTasks[pid] || [];
    const project = projects.find(p => p.id === selectedId);
    const drawerTask = drawerId ? tasksOf(selectedId).find(t => t.id === drawerId) : null;
    function showToast(t) {
      setToast(t);
      clearTimeout(window.__fdT);
      window.__fdT = setTimeout(() => setToast(null), 5000);
    }
    function updateTask(pid, tid, patch) {
      setAllTasks(prev => {
        let list = prev[pid].map(t => t.id === tid ? {
          ...t,
          ...patch
        } : t);
        if (patch.toggleNow) {
          const willOn = !prev[pid].find(t => t.id === tid).isNow;
          list = prev[pid].map(t => ({
            ...t,
            isNow: t.id === tid ? willOn : false
          }));
        }
        return {
          ...prev,
          [pid]: list
        };
      });
    }
    function addTask(pid, {
      title,
      priority,
      col
    }) {
      setAllTasks(prev => ({
        ...prev,
        [pid]: [...prev[pid], {
          id: uid(),
          title,
          priority,
          col,
          due: "",
          note: "",
          isNow: false
        }]
      }));
      showToast({
        message: "할 일을 추가했어요",
        tone: "success"
      });
    }
    function removeTask(pid, tid) {
      const t = tasksOf(pid).find(x => x.id === tid);
      setAllTasks(prev => ({
        ...prev,
        [pid]: prev[pid].filter(x => x.id !== tid)
      }));
      showToast({
        message: "할 일을 삭제했어요",
        actionLabel: "되돌리기",
        onAction: () => {
          setAllTasks(prev => ({
            ...prev,
            [pid]: [...prev[pid], t]
          }));
          setToast(null);
        }
      });
    }
    function removeProject(pid) {
      setProjects(prev => prev.filter(p => p.id !== pid));
      setAllTasks(prev => {
        const n = {
          ...prev
        };
        delete n[pid];
        return n;
      });
      if (selectedId === pid) {
        const next = projects.find(p => p.id !== pid);
        setSelectedId(next ? next.id : null);
      }
    }
    function newProject() {
      const id = "p" + ++_id;
      const palette = ["#4f46e5", "#ff5d3b", "#1f9d6b", "#c77d11", "#818cf8"];
      setProjects(prev => [...prev, {
        id,
        name: "새 프로젝트",
        color: palette[prev.length % palette.length]
      }]);
      setAllTasks(prev => ({
        ...prev,
        [id]: []
      }));
      setSelectedId(id);
    }

    // ---- render screens ----
    if (screen === "login") {
      return /*#__PURE__*/React.createElement(window.FDLogin, {
        onSignIn: () => setScreen("onboard"),
        onGuest: () => setScreen("onboard")
      });
    }
    if (screen === "onboard") {
      return /*#__PURE__*/React.createElement(Onboard, {
        onStart: () => setScreen("hub"),
        onSkip: () => setScreen("hub")
      });
    }
    return /*#__PURE__*/React.createElement(React.Fragment, null, screen === "hub" ? /*#__PURE__*/React.createElement(window.FDProjectHub, {
      projects: projects,
      selectedId: selectedId,
      tasksOf: tasksOf,
      onSelect: setSelectedId,
      onOpenBoard: () => setScreen("board"),
      onAdd: () => setAddOpen(true),
      onOpenTask: id => setDrawerId(id),
      onDeleteTask: id => {
        const t = tasksOf(selectedId).find(x => x.id === id);
        setDel({
          kind: "task",
          id,
          name: t.title
        });
      },
      onNewProject: newProject,
      onLogin: () => setScreen("login"),
      onDeleteProject: id => {
        const p = projects.find(x => x.id === id);
        setDel({
          kind: "project",
          id,
          name: p.name,
          count: tasksOf(id).length
        });
      }
    }) : /*#__PURE__*/React.createElement(window.FDBoard, {
      project: project,
      tasks: tasksOf(selectedId),
      doneToday: doneToday,
      onBack: () => setScreen("hub"),
      onAdd: () => setAddOpen(true),
      onOpen: id => setDrawerId(id),
      onToggleNow: id => updateTask(selectedId, id, {
        toggleNow: true
      }),
      onSettings: () => showToast({
        message: "설정은 곧 추가될 예정이에요"
      })
    }), addOpen ? /*#__PURE__*/React.createElement(window.FDAddTaskModal, {
      project: project,
      onClose: () => setAddOpen(false),
      onAdd: t => addTask(selectedId, t)
    }) : null, drawerTask ? /*#__PURE__*/React.createElement(window.FDTaskDrawer, {
      task: drawerTask,
      project: project,
      onClose: () => setDrawerId(null),
      onChange: patch => updateTask(selectedId, drawerId, patch),
      onDelete: () => {
        setDel({
          kind: "task",
          id: drawerId,
          name: drawerTask.title
        });
        setDrawerId(null);
      }
    }) : null, del ? /*#__PURE__*/React.createElement(window.FDDeleteConfirm, {
      kind: del.kind,
      name: del.name,
      count: del.count,
      onCancel: () => setDel(null),
      onConfirm: () => {
        del.kind === "project" ? removeProject(del.id) : removeTask(selectedId, del.id);
        setDel(null);
      }
    }) : null, toast ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: "fixed",
        bottom: 24,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 200
      }
    }, /*#__PURE__*/React.createElement(DS.Toast, {
      message: toast.message,
      actionLabel: toast.actionLabel,
      onAction: toast.onAction,
      tone: toast.tone
    })) : null);
  }

  // S1 — onboarding (single concept screen)
  function Onboard({
    onStart,
    onSkip
  }) {
    const {
      Button
    } = DS;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(120% 120% at 80% 0%, #eef0ff 0%, #fff 55%)",
        padding: 24
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 460,
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "inline-flex",
        gap: 6,
        alignItems: "flex-end",
        height: 56,
        marginBottom: 26
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 14,
        height: 24,
        background: "var(--indigo-200)",
        borderRadius: 4
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 14,
        height: 40,
        background: "var(--indigo-400)",
        borderRadius: 4
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 14,
        height: 56,
        background: "var(--focus)",
        borderRadius: 4
      }
    })), /*#__PURE__*/React.createElement("h1", {
      style: {
        fontSize: 32,
        fontWeight: 800,
        letterSpacing: "-.035em",
        color: "var(--ink)",
        lineHeight: 1.2
      }
    }, "\uC9C4\uD589 \uC911\uC778 \uC77C\uC774 \uC5EC\uB7EC \uAC1C\uC5EC\uB3C4,", /*#__PURE__*/React.createElement("br", null), "\uC9C0\uAE08 \uC9D1\uC911\uD560 \uAC74 ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--focus)"
      }
    }, "\uD558\uB098"), "\uC785\uB2C8\uB2E4."), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 16,
        color: "var(--body)",
        marginTop: 16,
        lineHeight: 1.6
      }
    }, "\uD504\uB85C\uC81D\uD2B8\uBCC4\uB85C \uBCF4\uB4DC\uB97C \uB098\uB204\uACE0, P1~P3\uB85C \uC6B0\uC120\uC21C\uC704\uB97C \uC815\uD558\uBA74 \uC790\uB3D9\uC73C\uB85C \uC815\uB82C\uB3FC\uC694. Doing \uCE74\uB4DC \uC911 \uB2E8 \uD558\uB098\uB9CC \u25C9 NOW\uB85C \uC9C0\uC815\uD558\uC138\uC694."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 10,
        justifyContent: "center",
        marginTop: 28
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      onClick: onSkip
    }, "\uAC74\uB108\uB6F0\uAE30"), /*#__PURE__*/React.createElement(Button, {
      size: "lg",
      onClick: onStart
    }, "\uC2DC\uC791\uD558\uAE30"))));
  }
  window.FDApp = App;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/flowdeck-app/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/flowdeck-app/Board.jsx
try { (() => {
// S3 — 메인 보드 (Board) · 핵심 화면
(function () {
  const DS = window.FlowdeckDesignSystem_42881e;
  const COLS = [{
    key: "todo",
    label: "To do"
  }, {
    key: "doing",
    label: "Doing"
  }, {
    key: "done",
    label: "Done"
  }];
  const ORDER = {
    p1: 0,
    p2: 1,
    p3: 2
  };
  function Board({
    project,
    tasks,
    doneToday,
    onBack,
    onAdd,
    onOpen,
    onToggleNow,
    onSettings
  }) {
    const {
      TaskCard,
      NowToggle,
      Button,
      IconButton,
      PriorityLabel
    } = DS;
    const Icon = window.FDIcon;
    const nowCount = tasks.filter(t => t.isNow).length;
    function colTasks(col) {
      return tasks.filter(t => t.col === col).sort((a, b) => ORDER[a.priority] - ORDER[b.priority]);
    }
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: "var(--soft)"
      }
    }, /*#__PURE__*/React.createElement("header", {
      style: topbar
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement(IconButton, {
      label: "\uD504\uB85C\uC81D\uD2B8 \uD5C8\uBE0C",
      variant: "ghost",
      onClick: onBack
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "ArrowLeft",
      size: 18
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 10,
        height: 10,
        borderRadius: "50%",
        background: project.color,
        flex: "none"
      }
    }), /*#__PURE__*/React.createElement("h1", {
      style: projName
    }, project.name)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 14
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: focusPill
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--focus)"
      }
    }, "\u25C9"), " \uC9C0\uAE08 \uC9D1\uC911: ", nowCount, "\uAC1C"), /*#__PURE__*/React.createElement("span", {
      style: doneCount
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Check",
      size: 14,
      color: "var(--success)"
    }), " \uC624\uB298 \uC644\uB8CC ", doneToday, "\uAC1C"), /*#__PURE__*/React.createElement(IconButton, {
      label: "\uC124\uC815",
      variant: "soft",
      onClick: onSettings
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Settings",
      size: 18
    })), /*#__PURE__*/React.createElement(Button, {
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Plus",
        size: 17
      }),
      onClick: onAdd
    }, "\uD560 \uC77C \uCD94\uAC00"))), nowCount === 0 ? /*#__PURE__*/React.createElement("div", {
      style: hint
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--focus)"
      }
    }, "\u25C9"), " \uC9C4\uD589 \uC911\uC778 \uC77C \uC911 \uD558\uB098\uB97C \u2018\uC9C0\uAE08 \uC9D1\uC911\u2019\uC73C\uB85C \uC9C0\uC815\uD574 \uBCF4\uC138\uC694.") : null, /*#__PURE__*/React.createElement("div", {
      style: boardArea
    }, COLS.map(c => {
      const items = colTasks(c.key);
      const dimDoing = c.key === "doing" && nowCount > 0;
      return /*#__PURE__*/React.createElement("section", {
        key: c.key,
        style: column
      }, /*#__PURE__*/React.createElement("div", {
        style: colHead
      }, /*#__PURE__*/React.createElement("span", {
        style: colTitle
      }, c.label), /*#__PURE__*/React.createElement("span", {
        style: colNum
      }, items.length)), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: 10
        }
      }, items.length === 0 ? /*#__PURE__*/React.createElement("div", {
        style: emptyCol
      }, emptyCopy(c.key)) : items.map(t => /*#__PURE__*/React.createElement("div", {
        key: t.id
      }, /*#__PURE__*/React.createElement(TaskCard, {
        title: t.title,
        priority: t.col === "done" ? "done" : t.priority,
        priorityText: t.col === "done" ? "완료" : t.isNow ? "1순위 · 오늘" : undefined,
        due: t.due,
        hasNote: !!t.note,
        isNow: t.isNow,
        dimmed: dimDoing,
        onClick: () => onOpen(t.id),
        actions: c.key === "doing" ? /*#__PURE__*/React.createElement(NowToggle, {
          size: "xs",
          compact: true,
          active: t.isNow,
          onClick: e => {
            e.stopPropagation();
            onToggleNow(t.id);
          }
        }) : null
      })))));
    })));
  }
  function emptyCopy(col) {
    if (col === "todo") return "아직 할 일이 없어요. 가장 중요한 것부터.";
    if (col === "doing") return "지금 집중할 일을 골라보세요.";
    return "완료한 일이 여기 모여요.";
  }
  const topbar = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    height: 64,
    padding: "0 24px",
    background: "#fff",
    borderBottom: "1px solid var(--line)",
    flex: "none"
  };
  const projName = {
    fontSize: 17,
    fontWeight: 700,
    color: "var(--ink)",
    letterSpacing: "-.02em",
    margin: 0,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  };
  const focusPill = {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    whiteSpace: "nowrap",
    fontSize: 13,
    fontWeight: 600,
    color: "var(--focus)",
    background: "var(--focus-tint)",
    border: "1px solid var(--focus-line)",
    padding: "6px 12px",
    borderRadius: "var(--radius-pill)"
  };
  const doneCount = {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    whiteSpace: "nowrap",
    fontSize: 13,
    fontWeight: 500,
    color: "var(--muted)"
  };
  const hint = {
    padding: "10px 24px",
    fontSize: 13.5,
    color: "var(--body)",
    background: "#fff",
    borderBottom: "1px solid var(--line)"
  };
  const boardArea = {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 16,
    padding: 24,
    alignItems: "start",
    overflowY: "auto",
    flex: 1
  };
  const column = {
    background: "var(--surface-card)",
    border: "1px solid var(--line)",
    borderRadius: "var(--radius-lg)",
    padding: 14
  };
  const colHead = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14
  };
  const colTitle = {
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: ".05em",
    textTransform: "uppercase",
    color: "var(--muted)"
  };
  const colNum = {
    fontSize: 12,
    fontWeight: 700,
    color: "var(--muted)",
    background: "var(--soft)",
    borderRadius: "var(--radius-pill)",
    minWidth: 22,
    height: 22,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0 7px"
  };
  const emptyCol = {
    padding: "22px 12px",
    textAlign: "center",
    fontSize: 13,
    color: "var(--muted)",
    border: "1px dashed var(--border-strong)",
    borderRadius: "var(--radius-sm)",
    lineHeight: 1.5
  };
  window.FDBoard = Board;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/flowdeck-app/Board.jsx", error: String((e && e.message) || e) }); }

// ui_kits/flowdeck-app/DeleteConfirm.jsx
try { (() => {
// S6 — 삭제 확인 모달
(function () {
  const DS = window.FlowdeckDesignSystem_42881e;
  function DeleteConfirm({
    kind = "task",
    name,
    count,
    onCancel,
    onConfirm
  }) {
    const {
      Button
    } = DS;
    const Icon = window.FDIcon;
    const isProject = kind === "project";
    return /*#__PURE__*/React.createElement("div", {
      onClick: onCancel,
      style: overlay,
      onKeyDown: e => {
        if (e.key === "Escape") onCancel();
      }
    }, /*#__PURE__*/React.createElement("div", {
      role: "dialog",
      "aria-modal": "true",
      onClick: e => e.stopPropagation(),
      style: sheet
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 14,
        padding: "24px 24px 0"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: iconWrap
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Trash2",
      size: 20,
      color: "var(--danger)"
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
      style: h3
    }, isProject ? "이 프로젝트를 삭제할까요?" : "이 할 일을 삭제할까요?"), /*#__PURE__*/React.createElement("p", {
      style: body
    }, /*#__PURE__*/React.createElement("b", {
      style: {
        color: "var(--ink)"
      }
    }, "\u201C", name, "\u201D"), isProject ? ` 프로젝트와 소속 카드 ${count}개가 모두 삭제됩니다. 되돌릴 수 없습니다.` : " 카드가 삭제됩니다. 되돌릴 수 없습니다."))), /*#__PURE__*/React.createElement("div", {
      style: foot
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      onClick: onCancel
    }, "\uCDE8\uC18C"), /*#__PURE__*/React.createElement(Button, {
      variant: "danger",
      onClick: onConfirm
    }, "\uC0AD\uC81C"))));
  }
  const overlay = {
    position: "fixed",
    inset: 0,
    background: "rgba(22,24,29,.42)",
    backdropFilter: "blur(2px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    zIndex: 110
  };
  const sheet = {
    background: "#fff",
    borderRadius: "var(--radius-xl)",
    boxShadow: "var(--shadow-modal)",
    width: 420,
    maxWidth: "100%",
    overflow: "hidden"
  };
  const iconWrap = {
    width: 42,
    height: 42,
    flex: "none",
    borderRadius: "var(--radius-md)",
    background: "var(--danger-bg)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  };
  const h3 = {
    fontSize: 18,
    fontWeight: 700,
    color: "var(--ink)",
    letterSpacing: "-.02em",
    margin: 0
  };
  const body = {
    fontSize: 14,
    lineHeight: 1.55,
    color: "var(--body)",
    marginTop: 6
  };
  const foot = {
    display: "flex",
    justifyContent: "flex-end",
    gap: 10,
    padding: "20px 24px 22px"
  };
  window.FDDeleteConfirm = DeleteConfirm;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/flowdeck-app/DeleteConfirm.jsx", error: String((e && e.message) || e) }); }

// ui_kits/flowdeck-app/Icons.jsx
try { (() => {
// Lucide icon wrapper for the Flowdeck UI kit.
// Loads real Lucide icon data from the CDN UMD global (window.lucide).
(function () {
  function Icon({
    name,
    size = 18,
    color = "currentColor",
    strokeWidth = 2,
    style,
    ...rest
  }) {
    const L = window.lucide || {};
    const node = L.icons && L.icons[name] || L[name] || null;
    if (!node) {
      return React.createElement("span", {
        style: {
          display: "inline-block",
          width: size,
          height: size,
          ...style
        }
      });
    }
    // IconNode UMD shape: ["svg", attrs, [["path",{...}], ...]]
    // or (older) a bare array of [tag, attrs] child tuples.
    const children = typeof node[0] === "string" ? node[2] || [] : node;
    return React.createElement("svg", {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: color,
      strokeWidth,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      style: {
        display: "block",
        flex: "none",
        ...style
      },
      ...rest
    }, children.map((c, i) => React.createElement(c[0], {
      key: i,
      ...c[1]
    })));
  }
  window.FDIcon = Icon;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/flowdeck-app/Icons.jsx", error: String((e && e.message) || e) }); }

// ui_kits/flowdeck-app/Login.jsx
try { (() => {
// S7 — 로그인 / 회원가입
(function () {
  const DS = window.FlowdeckDesignSystem_42881e;
  function Login({
    onSignIn,
    onGuest
  }) {
    const {
      Button
    } = DS;
    const Icon = window.FDIcon;
    const [mode, setMode] = React.useState("signin");
    return /*#__PURE__*/React.createElement("div", {
      style: wrap
    }, /*#__PURE__*/React.createElement("div", {
      style: card
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        justifyContent: "center",
        marginBottom: 22
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "../../assets/logo/flowdeck-symbol.svg",
      alt: "",
      style: {
        height: 30
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 24,
        fontWeight: 800,
        letterSpacing: "-.03em",
        color: "var(--indigo-700)"
      }
    }, "Flowdeck", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--indigo-500)"
      }
    }, "."))), /*#__PURE__*/React.createElement("h1", {
      style: title
    }, mode === "signin" ? "다시 오신 걸 환영해요" : "지금 시작해요"), /*#__PURE__*/React.createElement("p", {
      style: sub
    }, "\uB85C\uADF8\uC778\uD558\uBA74 \uBAA8\uB4E0 \uAE30\uAE30\uC5D0\uC11C \uBCF4\uB4DC\uAC00 \uB3D9\uAE30\uD654\uB3FC\uC694."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 12,
        marginTop: 22
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      style: lbl
    }, "\uC774\uBA54\uC77C"), /*#__PURE__*/React.createElement("input", {
      type: "email",
      placeholder: "you@example.com",
      style: field
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      style: lbl
    }, "\uBE44\uBC00\uBC88\uD638"), /*#__PURE__*/React.createElement("input", {
      type: "password",
      placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
      style: field
    })), /*#__PURE__*/React.createElement(Button, {
      block: true,
      onClick: onSignIn
    }, mode === "signin" ? "로그인" : "가입하기")), /*#__PURE__*/React.createElement("div", {
      style: divider
    }, /*#__PURE__*/React.createElement("span", {
      style: dline
    }), /*#__PURE__*/React.createElement("span", null, "\uB610\uB294"), /*#__PURE__*/React.createElement("span", {
      style: dline
    })), /*#__PURE__*/React.createElement("button", {
      style: googleBtn,
      onClick: onSignIn
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Chrome",
      size: 17,
      color: "var(--body)"
    }), " Google\uB85C \uACC4\uC18D\uD558\uAE30"), /*#__PURE__*/React.createElement("button", {
      style: guestBtn,
      onClick: onGuest
    }, "\uB85C\uADF8\uC778 \uC5C6\uC774 \uB458\uB7EC\uBCF4\uAE30"), /*#__PURE__*/React.createElement("p", {
      style: footNote
    }, mode === "signin" ? "계정이 없으신가요? " : "이미 계정이 있으신가요? ", /*#__PURE__*/React.createElement("a", {
      href: "#",
      onClick: e => {
        e.preventDefault();
        setMode(mode === "signin" ? "signup" : "signin");
      },
      style: link
    }, mode === "signin" ? "가입하기" : "로그인"))));
  }
  const wrap = {
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "radial-gradient(120% 120% at 80% 0%, #eef0ff 0%, #ffffff 55%)",
    padding: 24
  };
  const card = {
    width: 380,
    maxWidth: "100%",
    background: "#fff",
    border: "1px solid var(--line)",
    borderRadius: "var(--radius-xl)",
    boxShadow: "var(--shadow-md)",
    padding: "32px 30px"
  };
  const title = {
    fontSize: 22,
    fontWeight: 800,
    letterSpacing: "-.03em",
    color: "var(--ink)",
    textAlign: "center",
    margin: 0
  };
  const sub = {
    fontSize: 14,
    color: "var(--muted)",
    textAlign: "center",
    marginTop: 7
  };
  const lbl = {
    display: "block",
    fontSize: 13,
    fontWeight: 600,
    color: "var(--ink)",
    marginBottom: 6
  };
  const field = {
    height: 44,
    width: "100%",
    padding: "0 14px",
    fontFamily: "var(--font-sans)",
    fontSize: 14,
    color: "var(--ink)",
    border: "1px solid var(--border-strong)",
    borderRadius: "var(--radius-sm)",
    outline: "none"
  };
  const divider = {
    display: "flex",
    alignItems: "center",
    gap: 12,
    margin: "20px 0",
    color: "var(--muted)",
    fontSize: 12.5
  };
  const dline = {
    flex: 1,
    height: 1,
    background: "var(--line)"
  };
  const googleBtn = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    width: "100%",
    height: 44,
    fontSize: 14,
    fontWeight: 600,
    color: "var(--ink)",
    background: "#fff",
    border: "1px solid var(--border-strong)",
    borderRadius: "var(--radius-md)",
    cursor: "pointer",
    fontFamily: "var(--font-sans)"
  };
  const guestBtn = {
    display: "block",
    width: "100%",
    marginTop: 12,
    padding: "10px",
    fontSize: 13.5,
    fontWeight: 600,
    color: "var(--indigo-600)",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    fontFamily: "var(--font-sans)"
  };
  const footNote = {
    fontSize: 13,
    color: "var(--muted)",
    textAlign: "center",
    marginTop: 18
  };
  const link = {
    color: "var(--indigo-500)",
    fontWeight: 600
  };

  // divider line pseudo via flex children
  window.FDLogin = Login;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/flowdeck-app/Login.jsx", error: String((e && e.message) || e) }); }

// ui_kits/flowdeck-app/ProjectHub.jsx
try { (() => {
// S2 — 프로젝트 허브 / 카드 관리 ★
(function () {
  const DS = window.FlowdeckDesignSystem_42881e;
  const ORDER = {
    p1: 0,
    p2: 1,
    p3: 2
  };
  const COL_LABEL = {
    todo: "To do",
    doing: "Doing",
    done: "Done"
  };
  function ProjectHub({
    projects,
    selectedId,
    tasksOf,
    onSelect,
    onOpenBoard,
    onAdd,
    onOpenTask,
    onDeleteTask,
    onNewProject,
    onDeleteProject,
    onLogin
  }) {
    const {
      Button,
      IconButton,
      PriorityLabel
    } = DS;
    const Icon = window.FDIcon;
    const project = projects.find(p => p.id === selectedId);
    const tasks = [...tasksOf(selectedId)].sort((a, b) => ORDER[a.priority] - ORDER[b.priority]);
    function progress(pid) {
      const t = tasksOf(pid);
      if (!t.length) return 0;
      return Math.round(t.filter(x => x.col === "done").length / t.length * 100);
    }
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: "#fff"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: guestBanner
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "HardDrive",
      size: 14,
      color: "var(--indigo-500)"
    }), "\uB85C\uCEEC \uC800\uC7A5 \uC911 \xB7 \uB85C\uADF8\uC778\uD558\uBA74 \uBAA8\uB4E0 \uAE30\uAE30\uC5D0\uC11C \uB3D9\uAE30\uD654\uB3FC\uC694", /*#__PURE__*/React.createElement("a", {
      href: "#",
      style: {
        marginLeft: 6,
        color: "var(--indigo-500)",
        fontWeight: 600
      },
      onClick: e => {
        e.preventDefault();
        onLogin && onLogin();
      }
    }, "\uB85C\uADF8\uC778")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flex: 1,
        minHeight: 0
      }
    }, /*#__PURE__*/React.createElement("aside", {
      style: sidebar
    }, /*#__PURE__*/React.createElement("div", {
      style: brandRow
    }, /*#__PURE__*/React.createElement("img", {
      src: "../../assets/logo/flowdeck-symbol.svg",
      alt: "",
      style: {
        height: 24
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: wm
    }, "Flowdeck", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--indigo-500)"
      }
    }, "."))), /*#__PURE__*/React.createElement("div", {
      style: sideHead
    }, /*#__PURE__*/React.createElement("span", {
      style: sideLabel
    }, "\uD504\uB85C\uC81D\uD2B8"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        color: "var(--muted)"
      }
    }, projects.length)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 2,
        flex: 1,
        overflowY: "auto"
      }
    }, projects.map(p => {
      const sel = p.id === selectedId;
      const n = tasksOf(p.id).length;
      return /*#__PURE__*/React.createElement("button", {
        key: p.id,
        onClick: () => onSelect(p.id),
        style: projItem(sel)
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          width: 9,
          height: 9,
          borderRadius: "50%",
          background: p.color,
          flex: "none"
        }
      }), /*#__PURE__*/React.createElement("span", {
        style: {
          flex: 1,
          textAlign: "left",
          fontWeight: sel ? 600 : 500,
          color: sel ? "var(--ink)" : "var(--body)",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis"
        }
      }, p.name), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 11.5,
          color: "var(--muted)"
        }
      }, progress(p.id), "%"), projects.length > 1 ? /*#__PURE__*/React.createElement("span", {
        onClick: e => {
          e.stopPropagation();
          onDeleteProject(p.id);
        },
        style: delDot,
        title: "\uC0AD\uC81C"
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "Trash2",
        size: 13
      })) : null);
    })), /*#__PURE__*/React.createElement("button", {
      onClick: onNewProject,
      style: newProjBtn
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Plus",
      size: 16
    }), " \uC0C8 \uD504\uB85C\uC81D\uD2B8")), /*#__PURE__*/React.createElement("main", {
      style: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: mainHead
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: eyebrow
    }, "\uCE74\uB4DC \uAD00\uB9AC"), /*#__PURE__*/React.createElement("h1", {
      style: {
        fontSize: 24,
        fontWeight: 800,
        letterSpacing: "-.03em",
        color: "var(--ink)",
        margin: "2px 0 0"
      }
    }, project.name)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Plus",
        size: 16
      }),
      onClick: onAdd
    }, "\uD560 \uC77C \uCD94\uAC00"), /*#__PURE__*/React.createElement(Button, {
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "ArrowRight",
        size: 16
      }),
      iconRight: true,
      onClick: onOpenBoard
    }, "\uBCF4\uB4DC \uC5F4\uAE30"))), tasks.length === 0 ? /*#__PURE__*/React.createElement("div", {
      style: emptyState
    }, /*#__PURE__*/React.createElement("div", {
      style: emptyIcon
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Inbox",
      size: 26,
      color: "var(--muted)"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 16,
        fontWeight: 600,
        color: "var(--ink)"
      }
    }, "\uC544\uC9C1 \uD560 \uC77C\uC774 \uC5C6\uC5B4\uC694"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        color: "var(--muted)",
        marginBottom: 6
      }
    }, "\uAC00\uC7A5 \uC911\uC694\uD55C \uAC83\uBD80\uD130 \uCD94\uAC00\uD574 \uBCF4\uC138\uC694."), /*#__PURE__*/React.createElement(Button, {
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Plus",
        size: 16
      }),
      onClick: onAdd
    }, "\uD560 \uC77C \uCD94\uAC00")) : /*#__PURE__*/React.createElement("div", {
      style: {
        overflowY: "auto",
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("table", {
      style: table
    }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
      style: {
        ...th,
        width: "50%"
      }
    }, "\uC81C\uBAA9"), /*#__PURE__*/React.createElement("th", {
      style: th
    }, "\uC6B0\uC120\uC21C\uC704"), /*#__PURE__*/React.createElement("th", {
      style: th
    }, "\uC0C1\uD0DC"), /*#__PURE__*/React.createElement("th", {
      style: th
    }, "\uB9C8\uAC10"), /*#__PURE__*/React.createElement("th", {
      style: {
        ...th,
        width: 56
      }
    }))), /*#__PURE__*/React.createElement("tbody", null, tasks.map(t => /*#__PURE__*/React.createElement("tr", {
      key: t.id,
      style: tr,
      onClick: () => onOpenTask(t.id)
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        ...td,
        fontWeight: 600,
        color: "var(--ink)"
      }
    }, t.isNow ? /*#__PURE__*/React.createElement("span", {
      style: nowDot
    }, "\u25C9") : null, t.title), /*#__PURE__*/React.createElement("td", {
      style: td
    }, /*#__PURE__*/React.createElement(PriorityLabel, {
      level: t.col === "done" ? "done" : t.priority
    })), /*#__PURE__*/React.createElement("td", {
      style: td
    }, /*#__PURE__*/React.createElement("span", {
      style: colChip
    }, COL_LABEL[t.col])), /*#__PURE__*/React.createElement("td", {
      style: {
        ...td,
        color: "var(--muted)",
        fontVariantNumeric: "tabular-nums"
      }
    }, t.due || "—"), /*#__PURE__*/React.createElement("td", {
      style: td
    }, /*#__PURE__*/React.createElement("span", {
      onClick: e => {
        e.stopPropagation();
        onDeleteTask(t.id);
      },
      style: rowDel,
      title: "\uC0AD\uC81C"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Trash2",
      size: 15
    })))))))))));
  }
  const guestBanner = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "9px 20px",
    fontSize: 13,
    color: "var(--body)",
    background: "var(--indigo-50)",
    borderBottom: "1px solid var(--indigo-200)",
    flex: "none"
  };
  const sidebar = {
    width: 280,
    flex: "none",
    borderRight: "1px solid var(--line)",
    padding: "18px 16px",
    display: "flex",
    flexDirection: "column",
    background: "var(--soft)"
  };
  const brandRow = {
    display: "flex",
    alignItems: "center",
    gap: 9,
    padding: "0 6px 18px"
  };
  const wm = {
    fontSize: 19,
    fontWeight: 800,
    letterSpacing: "-.03em",
    color: "var(--indigo-700)"
  };
  const sideHead = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 8px 8px"
  };
  const sideLabel = {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: ".06em",
    textTransform: "uppercase",
    color: "var(--muted)"
  };
  const newProjBtn = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    marginTop: 10,
    padding: "10px",
    fontSize: 13.5,
    fontWeight: 600,
    color: "var(--indigo-600)",
    background: "#fff",
    border: "1px solid var(--indigo-200)",
    borderRadius: "var(--radius-md)",
    cursor: "pointer",
    fontFamily: "var(--font-sans)"
  };
  function projItem(sel) {
    return {
      display: "flex",
      alignItems: "center",
      gap: 9,
      padding: "9px 10px",
      borderRadius: "var(--radius-md)",
      border: "none",
      background: sel ? "#fff" : "transparent",
      boxShadow: sel ? "var(--shadow-xs)" : "none",
      cursor: "pointer",
      fontFamily: "var(--font-sans)",
      fontSize: 14
    };
  }
  const delDot = {
    display: "inline-flex",
    color: "var(--muted)",
    opacity: .6
  };
  const mainHead = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    padding: "26px 28px 18px",
    borderBottom: "1px solid var(--line)"
  };
  const eyebrow = {
    fontSize: 11.5,
    fontWeight: 700,
    letterSpacing: ".14em",
    textTransform: "uppercase",
    color: "var(--indigo-500)"
  };
  const table = {
    width: "100%",
    borderCollapse: "collapse"
  };
  const th = {
    textAlign: "left",
    padding: "12px 28px",
    fontSize: 11.5,
    fontWeight: 700,
    letterSpacing: ".04em",
    textTransform: "uppercase",
    color: "var(--muted)",
    borderBottom: "1px solid var(--line)"
  };
  const tr = {
    cursor: "pointer",
    borderBottom: "1px solid var(--line)"
  };
  const td = {
    padding: "14px 28px",
    fontSize: 14,
    verticalAlign: "middle"
  };
  const colChip = {
    fontSize: 12.5,
    fontWeight: 500,
    color: "var(--body)",
    background: "var(--soft)",
    border: "1px solid var(--line)",
    padding: "3px 10px",
    borderRadius: "var(--radius-pill)"
  };
  const nowDot = {
    color: "var(--focus)",
    marginRight: 7
  };
  const rowDel = {
    display: "inline-flex",
    color: "var(--muted)",
    cursor: "pointer"
  };
  const emptyState = {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    textAlign: "center"
  };
  const emptyIcon = {
    width: 56,
    height: 56,
    borderRadius: "var(--radius-xl)",
    background: "var(--soft)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4
  };
  window.FDProjectHub = ProjectHub;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/flowdeck-app/ProjectHub.jsx", error: String((e && e.message) || e) }); }

// ui_kits/flowdeck-app/TaskDrawer.jsx
try { (() => {
// S4 — 태스크 상세 드로어 (우측 슬라이드)
(function () {
  const DS = window.FlowdeckDesignSystem_42881e;
  function TaskDrawer({
    task,
    project,
    onClose,
    onChange,
    onDelete
  }) {
    const {
      SegmentedControl,
      NowToggle,
      Button
    } = DS;
    const Icon = window.FDIcon;
    if (!task) return null;
    const canFocus = task.col === "doing";
    return /*#__PURE__*/React.createElement("div", {
      style: overlay,
      onClick: onClose
    }, /*#__PURE__*/React.createElement("aside", {
      style: panel,
      onClick: e => e.stopPropagation(),
      onKeyDown: e => {
        if (e.key === "Escape") onClose();
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: head
    }, /*#__PURE__*/React.createElement("div", {
      style: projTag
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: project.color
      }
    }), project.name), /*#__PURE__*/React.createElement("button", {
      onClick: onClose,
      style: xBtn,
      "aria-label": "\uB2EB\uAE30"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "X",
      size: 18
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "4px 24px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 22,
        overflowY: "auto"
      }
    }, /*#__PURE__*/React.createElement("input", {
      value: task.title,
      onChange: e => onChange({
        title: e.target.value
      }),
      style: titleInput
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: lbl
    }, "\uC6B0\uC120\uC21C\uC704"), /*#__PURE__*/React.createElement(SegmentedControl, {
      value: task.priority,
      onChange: v => onChange({
        priority: v
      }),
      options: [{
        value: "p1",
        label: "1순위",
        tone: "focus"
      }, {
        value: "p2",
        label: "2순위"
      }, {
        value: "p3",
        label: "3순위"
      }]
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: lbl
    }, "\uC0C1\uD0DC"), /*#__PURE__*/React.createElement(SegmentedControl, {
      value: task.col,
      onChange: v => onChange({
        col: v
      }),
      options: [{
        value: "todo",
        label: "To do"
      }, {
        value: "doing",
        label: "Doing"
      }, {
        value: "done",
        label: "Done"
      }]
    })), canFocus ? /*#__PURE__*/React.createElement("div", {
      style: focusRow
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        fontWeight: 600,
        color: "var(--ink)"
      }
    }, "\uC9C0\uAE08 \uC9D1\uC911"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12.5,
        color: "var(--muted)",
        marginTop: 2
      }
    }, "\uBCF4\uB4DC\uB2F9 \uB2E8 \uD558\uB098\uB9CC NOW\uAC00 \uB429\uB2C8\uB2E4.")), /*#__PURE__*/React.createElement(NowToggle, {
      active: task.isNow,
      onClick: () => onChange({
        toggleNow: true
      })
    })) : null, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: lbl
    }, "\uB9C8\uAC10\uC77C"), /*#__PURE__*/React.createElement("div", {
      style: dueField
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Calendar",
      size: 16,
      color: "var(--muted)"
    }), task.due || "지정 안 함")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: lbl
    }, "\uBA54\uBAA8"), /*#__PURE__*/React.createElement("textarea", {
      defaultValue: task.note,
      placeholder: "\uBA54\uBAA8\uB97C \uC785\uB825\uD558\uC138\uC694",
      style: memo
    }))), /*#__PURE__*/React.createElement("div", {
      style: foot
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Trash2",
        size: 16,
        color: "var(--danger)"
      }),
      onClick: onDelete,
      style: {
        color: "var(--danger)"
      }
    }, "\uC0AD\uC81C"), /*#__PURE__*/React.createElement("span", {
      style: saved
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Check",
      size: 14,
      color: "var(--success)"
    }), " \uC790\uB3D9 \uC800\uC7A5\uB428"))));
  }
  const overlay = {
    position: "fixed",
    inset: 0,
    background: "rgba(22,24,29,.32)",
    display: "flex",
    justifyContent: "flex-end",
    zIndex: 90
  };
  const panel = {
    width: 400,
    maxWidth: "92%",
    height: "100%",
    background: "#fff",
    boxShadow: "var(--shadow-lg)",
    display: "flex",
    flexDirection: "column"
  };
  const head = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 24px"
  };
  const projTag = {
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    fontSize: 13,
    color: "var(--muted)",
    fontWeight: 500
  };
  const xBtn = {
    width: 34,
    height: 34,
    border: "none",
    background: "transparent",
    color: "var(--muted)",
    borderRadius: "var(--radius-md)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  };
  const titleInput = {
    fontSize: 20,
    fontWeight: 700,
    color: "var(--ink)",
    letterSpacing: "-.02em",
    border: "none",
    outline: "none",
    borderBottom: "1px solid transparent",
    padding: "2px 0",
    fontFamily: "var(--font-sans)"
  };
  const lbl = {
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: ".04em",
    textTransform: "uppercase",
    color: "var(--muted)",
    marginBottom: 10
  };
  const focusRow = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    padding: 16,
    background: "var(--focus-tint)",
    border: "1px solid var(--focus-line)",
    borderRadius: "var(--radius-md)"
  };
  const dueField = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    height: 42,
    padding: "0 14px",
    border: "1px solid var(--border-strong)",
    borderRadius: "var(--radius-sm)",
    fontSize: 14,
    color: "var(--body)",
    width: "100%"
  };
  const memo = {
    width: "100%",
    minHeight: 90,
    padding: 12,
    fontFamily: "var(--font-sans)",
    fontSize: 14,
    color: "var(--ink)",
    border: "1px solid var(--border-strong)",
    borderRadius: "var(--radius-sm)",
    outline: "none",
    resize: "vertical",
    lineHeight: 1.5
  };
  const foot = {
    marginTop: "auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 24px",
    borderTop: "1px solid var(--line)"
  };
  const saved = {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    fontSize: 12.5,
    color: "var(--muted)",
    fontWeight: 500
  };
  window.FDTaskDrawer = TaskDrawer;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/flowdeck-app/TaskDrawer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/flowdeck-app/data.js
try { (() => {
// Flowdeck UI kit — sample data (guest mode). Plain global, no exports.
window.FD_DATA = {
  projects: [{
    id: "p1",
    name: "런칭 준비",
    color: "#4f46e5",
    note: "1인 SaaS v2 출시"
  }, {
    id: "p2",
    name: "클라이언트 · 카페 리브랜딩",
    color: "#ff5d3b",
    note: ""
  }, {
    id: "p3",
    name: "뉴스레터",
    color: "#1f9d6b",
    note: ""
  }],
  tasks: {
    p1: [{
      id: "t1",
      title: "투자자 미팅 자료 마감",
      priority: "p1",
      col: "doing",
      due: "오늘",
      note: "10장 이내로",
      isNow: true
    }, {
      id: "t2",
      title: "고객 온보딩 이메일 시퀀스",
      priority: "p2",
      col: "doing",
      due: "",
      note: "",
      isNow: false
    }, {
      id: "t3",
      title: "랜딩 페이지 카피 다듬기",
      priority: "p2",
      col: "todo",
      due: "수",
      note: "",
      isNow: false
    }, {
      id: "t4",
      title: "가격 페이지 A/B 안 정리",
      priority: "p3",
      col: "todo",
      due: "",
      note: "메모 있음",
      isNow: false
    }, {
      id: "t5",
      title: "베타 피드백 취합",
      priority: "p3",
      col: "todo",
      due: "",
      note: "",
      isNow: false
    }, {
      id: "t6",
      title: "결제 연동 테스트",
      priority: "p2",
      col: "done",
      due: "",
      note: "",
      isNow: false
    }],
    p2: [{
      id: "t7",
      title: "로고 시안 3안 발송",
      priority: "p1",
      col: "doing",
      due: "내일",
      note: "",
      isNow: true
    }, {
      id: "t8",
      title: "컬러 팔레트 확정",
      priority: "p2",
      col: "todo",
      due: "",
      note: "",
      isNow: false
    }, {
      id: "t9",
      title: "메뉴판 인쇄 입고",
      priority: "p2",
      col: "done",
      due: "",
      note: "",
      isNow: false
    }],
    p3: [{
      id: "t10",
      title: "이번 호 주제 선정",
      priority: "p2",
      col: "todo",
      due: "",
      note: "",
      isNow: false
    }]
  }
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/flowdeck-app/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Chip = __ds_scope.Chip;

__ds_ns.PriorityLabel = __ds_scope.PriorityLabel;

__ds_ns.EmptyState = __ds_scope.EmptyState;

__ds_ns.Modal = __ds_scope.Modal;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.DatePicker = __ds_scope.DatePicker;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.SegmentedControl = __ds_scope.SegmentedControl;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Column = __ds_scope.Column;

__ds_ns.NowToggle = __ds_scope.NowToggle;

__ds_ns.TaskCard = __ds_scope.TaskCard;

})();
