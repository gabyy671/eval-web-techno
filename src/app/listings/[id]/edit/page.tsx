import Link from "next/link";
import { redirect } from "next/navigation";
import { getAnnonce, updateAnnonce } from "@/lib/annonces";
import { AnnonceForm } from "@/components/AnnonceForm";

export default async function EditAnnoncePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const annonceId = Number(id);

  const annonce = await getAnnonce(annonceId);

  async function updateAnnonceAndRedirect(form: FormData) {
    "use server";

    const formData = new FormData();
    formData.set("id", String(annonceId));
    formData.set("titre", String(form.get("titre") || ""));
    formData.set("description", String(form.get("description") || ""));
    formData.set("prix", form.get("prix") || "");

    await updateAnnonce(formData);

    redirect(`/listings/${annonceId}`);
  }

  return (
    <main>
      <h1>Modifier le livre</h1>

      <AnnonceForm
        action={updateAnnonceAndRedirect}
        annonce={annonce}
        buttonText="Enregistrer les modifications"
      />

      <Link href={`/listings/${annonceId}`}>Annuler</Link>
    </main>
  );
}
