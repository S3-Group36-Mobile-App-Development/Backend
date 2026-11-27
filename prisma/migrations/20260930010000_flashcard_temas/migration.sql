-- Reestructura flashcards en dos niveles: Tema (contenedor) -> Flashcard (card).
-- Los datos previos son de prueba (seed), así que se limpian para partir de una
-- base consistente; el seed vuelve a poblar temas y cards al arrancar.

-- 1. Limpia datos dependientes de las cards viejas y las cards mismas.
DELETE FROM "flashcard_reacciones";
DELETE FROM "flashcard_vistas";
DELETE FROM "flashcards";

-- 2. Tabla de temas (nivel 1 / menú).
CREATE TABLE "flashcard_temas" (
    "id" BIGSERIAL NOT NULL,
    "titulo" TEXT NOT NULL,
    "categoria" TEXT NOT NULL,
    "icon_type" TEXT NOT NULL DEFAULT 'search',
    CONSTRAINT "flashcard_temas_pkey" PRIMARY KEY ("id")
);

-- 3. Ajusta flashcards: fuera categoria/icon_type (ahora viven en el tema),
--    entra tema_id con su FK.
ALTER TABLE "flashcards" DROP COLUMN "categoria";
ALTER TABLE "flashcards" DROP COLUMN "icon_type";
ALTER TABLE "flashcards" ADD COLUMN "tema_id" BIGINT NOT NULL;

ALTER TABLE "flashcards"
    ADD CONSTRAINT "flashcards_tema_id_fkey"
    FOREIGN KEY ("tema_id") REFERENCES "flashcard_temas"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;
