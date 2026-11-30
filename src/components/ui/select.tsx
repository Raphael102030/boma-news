import { useId, type ReactNode, type SelectHTMLAttributes } from "react";
import { ChevronDown, type LucideIcon } from "lucide-react";
import { FieldError, inputClasses } from "./field";

type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "className"> & {
  label: string;
  icon: LucideIcon;
  placeholder: string;
  error?: string;
  children: ReactNode;
};

export function Select({ label, icon: Icon, placeholder, error, id, children, ...props }: SelectProps) {
  const autoId = useId();
  const selectId = id ?? autoId;
  const errorId = `${selectId}-error`;

  return (
    <div>
      <label htmlFor={selectId} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      <div className="relative">
        <Icon
          className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-muted"
          aria-hidden
        />
        <select
          id={selectId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`${inputClasses(error, true).replace("text-ink", props.value === "" ? "text-muted/70" : "text-ink")} cursor-pointer appearance-none`}
          {...props}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-4 top-1/2 size-[18px] -translate-y-1/2 text-muted"
          aria-hidden
        />
      </div>
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
}
