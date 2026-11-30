export function AuthHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header>
      <h1 className="text-[28px] font-semibold leading-tight tracking-tight sm:text-[32px]">
        {title}
      </h1>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{subtitle}</p>
    </header>
  );
}

/** Petite illustration affichée au-dessus du formulaire sur mobile (masquée sur écran bas). */
export function MobileIllustrationSlot({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6 flex justify-center lg:hidden [@media(max-height:720px)]:hidden">
      {children}
    </div>
  );
}
