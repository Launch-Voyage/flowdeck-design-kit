export interface DatePickerProps {
  /** ISO date string (yyyy-mm-dd) or "". */
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  placeholder?: string;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  style?: React.CSSProperties;
}

/** DS-styled due-date picker with a leading calendar icon over a native date input. */
export function DatePicker(props: DatePickerProps): JSX.Element;
