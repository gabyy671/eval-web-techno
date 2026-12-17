import Link from "next/link";
import { redirect } from "next/navigation";
import { getAnnonce, deleteAnnonce } from "@/lib/annonces";

export default async function AnnoncePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const annonceId = Number(id);

  const annonce = await getAnnonce(annonceId);

  async function deleteAnnonceAndRedirect() {
    "use server";

    await deleteAnnonce(annonceId);

    redirect("/");
  }

  return (
    <main>
      <h1>{annonce.titre}</h1>

      <p>
        <strong>Description : </strong> {annonce.description}
      </p>

      <p>
        <strong>Date d&apos;ajout:</strong>{" "}
        {annonce.date_ajout.toLocaleDateString("fr-FR")}
      </p>

      <h2>Prix</h2>
      <p>{annonce.prix}</p>

      <Link href={`/listings/${annonce.id}/edit`}>Modifier</Link>

      <form action={deleteAnnonceAndRedirect}>
        <button type="submit">Supprimer</button>
      </form>
    </main>
  );
}
