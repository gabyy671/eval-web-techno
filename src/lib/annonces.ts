'use server';

import { eq, desc } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { getDb } from '@/db';
import { annonces } from '@/db/schema';

// GET ALL AnnonceS
export async function getAnnonces() {
  try {
    const db = getDb();

    const rows = await db
      .select()
      .from(annonces)
      .orderBy(desc(annonces.date_ajout));

    return rows;
  } catch (err) {
    console.error('GET annonces error:', err);
    throw new Error('Database query failed');
  }
}

// GET ONE Annonce
export async function getAnnonce(id: number) {
  try {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error('Invalid annonce ID');
    }

    const db = getDb();

    const [annonce] = await db
      .select()
      .from(annonces)
      .where(eq(annonces.id, id));

    if (!annonce) {
      throw new Error('Annonce not found');
    }

    return annonce;
  } catch (err) {
    console.error('GET annonce error:', err);
    throw err;
  }
}

// CREATE Annonce
export async function createAnnonce(form: FormData) {
  try {
    const titre = String(form.get('titre') || '').trim();
    const description = String(form.get('description') || '').trim();
    const prix = Number(form.get('prix') || '');

    if (!titre || !description || !prix) {
      throw new Error('no parameters are optionnable');
    }

    const db = getDb();

    const [created] = await db
      .insert(annonces)
      .values({ titre, description, prix })
      .returning();

    revalidatePath('/');

    return created;
  } catch (err) {
    console.error('POST annonces error:', err);
    throw err;
  }
}

// UPDATE Annonce
export async function updateAnnonce(form: FormData) {
  try {
    const id = Number(form.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      throw new Error('Invalid annonce ID');
    }

    const titre = String(form.get('titre') || '').trim();
    const description = String(form.get('description') || '').trim();
    const prix = Number(form.get('prix') || '');

    if (!titre || !description || !prix) {
      throw new Error('All fields are required');
    }

    const db = getDb();

    const [updated] = await db
      .update(annonces)
      .set({ titre, description, prix })
      .where(eq(annonces.id, id))
      .returning();

    if (!updated) {
      throw new Error('Annonce not found');
    }

    revalidatePath('/');
    revalidatePath(`/annonce/${id}`);

    return updated;
  } catch (err) {
    console.error('PATCH annonce error:', err);
    throw err;
  }
}

// DELETE Annonce
export async function deleteAnnonce(id: number) {
  try {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error('Invalid annonce ID');
    }

    const db = getDb();

    const [deleted] = await db
      .delete(annonces)
      .where(eq(annonces.id, id))
      .returning();

    if (!deleted) {
      throw new Error('Annonce not found');
    }

    revalidatePath('/');
    revalidatePath(`/annonce/${id}`);

    return { deleted: true, id };
  } catch (err) {
    console.error('DELETE annonce error:', err);
    throw err;
  }
}
