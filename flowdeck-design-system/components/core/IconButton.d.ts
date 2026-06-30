import React from "react";

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible label / tooltip — required since the button has no text. */
  label: string;
  size?: "sm" | "md" | "lg";
  variant?: "ghost" | "soft" | "solid";
  children?: React.ReactNode;
}

/** Icon-only button for toolbars, card menus, and drawer headers. */
export function IconButton(props: IconButtonProps): JSX.Element;
