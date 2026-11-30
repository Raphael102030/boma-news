const SIZES = {
  sm: "size-9 rounded-full text-xs",
  md: "size-11 rounded-full text-sm",
  lg: "size-20 text-2xl rounded-2xl",
} as const;

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

export function Avatar({ name, size = "md" }: { name: string; size?: keyof typeof SIZES }) {
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center bg-brand-soft font-semibold text-brand ${SIZES[size]}`}
    >
      {initials(name)}
    </span>
  );
}
