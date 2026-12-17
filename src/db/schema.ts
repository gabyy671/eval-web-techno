import { pgTable, serial, text, boolean, timestamp, integer } from "drizzle-orm/pg-core";

export const annonces = pgTable("books", {
  id: serial("id").primaryKey(),
  titre: text("titre").notNull(),
  description: text("description").notNull(),
  prix: integer().notNull(),
  date_ajout: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type Annonce = typeof annonces.$inferSelect;
export type NewAnnonce = typeof annonces.$inferInsert;
