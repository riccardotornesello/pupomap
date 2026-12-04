-- Rename the pupo columns from Italian to English (data is preserved).
ALTER TABLE "pupo" RENAME COLUMN "nome" TO "name";--> statement-breakpoint
ALTER TABLE "pupo" RENAME COLUMN "descrizione" TO "description";--> statement-breakpoint
ALTER TABLE "pupo" RENAME COLUMN "autore" TO "author";--> statement-breakpoint
ALTER TABLE "pupo" RENAME COLUMN "indirizzo" TO "address";--> statement-breakpoint
ALTER TABLE "pupo" RENAME COLUMN "anno" TO "year";--> statement-breakpoint
ALTER TABLE "pupo" RENAME COLUMN "pubblicato" TO "published";--> statement-breakpoint
ALTER INDEX "pupo_anno_idx" RENAME TO "pupo_year_idx";
