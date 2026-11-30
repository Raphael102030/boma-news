import { redirect } from "next/navigation";

export const instant = false;

// Temporaire : sans session, on envoie vers la connexion.
// Plus tard : rediriger vers /fil si l’habitant est connecté.
export default function HomePage() {
  redirect("/connexion");
}
