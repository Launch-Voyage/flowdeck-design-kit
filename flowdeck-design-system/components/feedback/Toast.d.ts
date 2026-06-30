export interface ToastProps {
  message: string;
  /** Optional action text (e.g. "되돌리기"). */
  actionLabel?: string;
  onAction?: () => void;
  tone?: "default" | "success" | "danger";
  style?: React.CSSProperties;
}

/** Brief toast notification — undo-after-delete, completion nudges. */
export function Toast(props: ToastProps): JSX.Element;
