import Link from "next/link";
import { redirect } from "next/navigation";
import { createAnnonce } from "@/lib/annonces";
import { AnnonceForm } from "@/components/AnnonceForm";

export default function NewAnnoncePage() {
  async function createAnnonceAndRedirect(form: FormData) {
    "use server";

    const titre = String(form.get("titre") || "");
    const description = String(form.get("description") || "");
    const prix = form.get("prix");

    if (!titre.trim() || !prix || !description.trim()) {
      throw new Error("Impossible d'ajouter l'annonce.");
    }

    await createAnnonce(form);

    redirect("/");
  }

  return (
    <main>
      <h1>Créer une nouvelle annonce</h1>

      <AnnonceForm
        action={createAnnonceAndRedirect}
        buttonText="Créer l'annonce"
      />

      <Link href="/">Annuler</Link>
    </main>
  );
}
