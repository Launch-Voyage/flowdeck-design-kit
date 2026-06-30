import React from "react";

export interface ModalProps {
  open?: boolean;
  onClose?: () => void;
  title?: string;
  subtitle?: string;
  /** Header icon node (shown in a tinted square). */
  icon?: React.ReactNode;
  /** "danger" tints the icon red for destructive confirms. */
  tone?: "default" | "danger";
  /** Action row, typically a pair of <Button>s. */
  footer?: React.ReactNode;
  width?: number;
  children?: React.ReactNode;
}

/** Centered modal dialog with dimmed backdrop — add-task and delete-confirm flows. */
export function Modal(props: ModalProps): JSX.Element | null;
