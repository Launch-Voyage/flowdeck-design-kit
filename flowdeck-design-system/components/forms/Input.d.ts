import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  /** Helper text below the field. */
  hint?: string;
  /** Error message — turns the border red and overrides hint. */
  error?: string;
  size?: "sm" | "md" | "lg";
}

/** Single-line text input with label, hint, and error states. */
export function Input(props: InputProps): JSX.Element;
