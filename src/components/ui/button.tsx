type Variant = "primary" | "secondary";

const base =
  "inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-60 active:scale-98";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-white shadow-[0_4px_14px_rgba(0,113,227,0.32)] hover:bg-brand-dark hover:shadow-[0_6px_20px_rgba(0,113,227,0.42)] active:bg-brand-dark",
  secondary:
    "border border-brand/25 bg-white text-brand hover:bg-brand-soft active:bg-brand-soft",
};

/** Classes réutilisables pour <button> ET <Link> (même rendu partout). */
export function buttonStyles(variant: Variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`.trim();
}
