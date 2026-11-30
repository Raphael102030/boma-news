import { useId, type ReactNode } from "react";
import { Check } from "lucide-react";

type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
  disabled?: boolean;
  invalid?: boolean;
};

export function Checkbox({ checked, onChange, children, disabled, invalid }: CheckboxProps) {
  const id = useId();

  return (
    <label
      htmlFor={id}
      className={`flex items-start gap-3 ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
    >
      <input
        id={id}
        type="checkbox"
        className="peer sr-only"
        checked={checked}
        disabled={disabled}
        aria-invalid={invalid ? true : undefined}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span
        aria-hidden
        className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border-2 bg-white text-white transition-colors peer-checked:border-brand peer-checked:bg-brand peer-focus-visible:ring-4 peer-focus-visible:ring-brand/20 [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100 ${
          invalid ? "border-live" : "border-black/20"
        }`}
      >
        <Check className="size-3.5" strokeWidth={3} />
      </span>
      <span className="text-sm leading-snug text-ink">{children}</span>
    </label>
  );
}
