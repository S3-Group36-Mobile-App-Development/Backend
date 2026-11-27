-- Reestructura flashcards en dos niveles: Tema (contenedor) -> Flashcard (card).
-- Migración SEGURA e IDEMPOTENTE: funciona sobre bases limpias (local) y sobre
-- bases con datos o en estado parcial por un intento previo fallido (Render).

-- 1. Tabla de temas (nivel 1 / menú).
CREATE TABLE IF NOT EXISTS "flashcard_temas" (
    "id" BIGSERIAL NOT NULL,
    "titulo" TEXT NOT NULL,
    "categoria" TEXT NOT NULL,
    "icon_type" TEXT NOT NULL DEFAULT 'search',
    CONSTRAINT "flashcard_temas_pkey" PRIMARY KEY ("id")
);

-- 2. Agrega tema_id como NULLABLE (no rompe si ya hay cards).
ALTER TABLE "flashcards" ADD COLUMN IF NOT EXISTS "tema_id" BIGINT;

-- 3. Si hay cards existentes y todavía no hay ningún tema, crea uno por defecto
--    y apunta las cards huérfanas a él (para poder imponer NOT NULL luego).
INSERT INTO "flashcard_temas" ("titulo", "categoria", "icon_type")
SELECT 'General', 'INFORMATIVAS', 'search'
WHERE EXISTS (SELECT 1 FROM "flashcards")
  AND NOT EXISTS (SELECT 1 FROM "flashcard_temas");

UPDATE "flashcards"
SET "tema_id" = (SELECT "id" FROM "flashcard_temas" ORDER BY "id" ASC LIMIT 1)
WHERE "tema_id" IS NULL;

-- 4. Impón NOT NULL y la FK (solo si aún no existe la FK).
ALTER TABLE "flashcards" ALTER COLUMN "tema_id" SET NOT NULL;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'flashcards_tema_id_fkey'
  ) THEN
    ALTER TABLE "flashcards"
      ADD CONSTRAINT "flashcards_tema_id_fkey"
      FOREIGN KEY ("tema_id") REFERENCES "flashcard_temas"("id")
      ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;

-- 5. Quita las columnas que ahora viven en el tema (si todavía existen).
ALTER TABLE "flashcards" DROP COLUMN IF EXISTS "categoria";
ALTER TABLE "flashcards" DROP COLUMN IF EXISTS "icon_type";
