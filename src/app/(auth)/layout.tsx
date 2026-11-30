import { LoginIllustration } from "@/components/illustrations/login-illustration";
import { Logo } from "@/components/ui/logo";

/** Gabarit commun d'authentification : connexion, inscription, mot de passe oublié. */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative grid min-h-dvh overflow-hidden bg-brand-soft lg:grid-cols-2">
      {/* Colonne gauche : Formulaire */}
      <section className="relative flex flex-col justify-between px-6 py-6 sm:px-10 lg:px-16 lg:py-10">
        <Logo />
        <div className="mx-auto my-auto flex w-full max-w-[420px] flex-col justify-center py-8">
          {children}
        </div>
        <p className="pt-4 text-center text-xs text-muted lg:text-left">
          © 2026 BomaNews · Le média local de la ville de Boma
        </p>
      </section>

      {/* Colonne droite : Illustration et présentation (ordinateur ≥ lg) */}
      <aside
        aria-hidden
        className="relative hidden flex-col items-center justify-center p-8 lg:flex xl:p-12"
      >
        <LoginIllustration className="relative h-auto w-full max-w-[360px] lg:max-w-[420px] xl:max-w-[480px]" />
        <div className="mt-8 max-w-sm text-center">
          <p className="text-lg font-semibold text-brand-navy">Restez connecté à votre ville</p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            Suivez la mairie, les radios, églises et commerces de Boma en direct et sans intermédiaire.
          </p>
        </div>
      </aside>
    </main>
  );
}
