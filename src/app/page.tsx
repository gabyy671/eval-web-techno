import { getAnnonces } from "@/lib/annonces";
import { type Annonce } from "@/db/schema";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let initialAnnonces: Annonce[] = [];

  try {
    initialAnnonces = await getAnnonces();
  } catch (err) {
    console.error("Failed to fetch annonces:", err);
  }

  return (
    <main>
      <h1>Petites Annonces</h1>

      <Link href="/listings/new">Create a new annonce</Link>

      <ul>
        {initialAnnonces.map((annonce) => (
          <li key={annonce.id}>
            <h2>{annonce.titre}</h2>
            <Link href={`/listings/${annonce.id}`}>Read more</Link>
            {" | "}
            <Link href={`/listings/${annonce.id}/edit`}>Edit</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
