export interface SwitchProps {
  checked?: boolean;
  onChange?: (next: boolean) => void;
  disabled?: boolean;
  /** Optional trailing label; renders the switch + text as one clickable row. */
  label?: string;
  id?: string;
}

/** Boolean toggle switch for settings and options. */
export function Switch(props: SwitchProps): JSX.Element;
