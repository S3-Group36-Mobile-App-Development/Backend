-- Enum de tipo de reacción
CREATE TYPE "tipo_reaccion" AS ENUM ('LIKE', 'DISLIKE');

-- Campos nuevos en flashcards (fuente, icono y contadores agregados)
ALTER TABLE "flashcards" ADD COLUMN "fuente" TEXT;
ALTER TABLE "flashcards" ADD COLUMN "icon_type" TEXT NOT NULL DEFAULT 'search';
ALTER TABLE "flashcards" ADD COLUMN "like_count" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "flashcards" ADD COLUMN "dislike_count" INTEGER NOT NULL DEFAULT 0;

-- Tabla de reacciones (una por usuario+flashcard)
CREATE TABLE "flashcard_reacciones" (
    "id" BIGSERIAL NOT NULL,
    "usuario_id" BIGINT NOT NULL,
    "flashcard_id" BIGINT NOT NULL,
    "tipo" "tipo_reaccion" NOT NULL,
    "creada_en" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizada_en" TIMESTAMPTZ(6) NOT NULL,
    CONSTRAINT "flashcard_reacciones_pkey" PRIMARY KEY ("id")
);

-- Una sola reacción por usuario+flashcard (permite cambiarla, no duplicarla)
CREATE UNIQUE INDEX "flashcard_reacciones_usuario_id_flashcard_id_key"
    ON "flashcard_reacciones"("usuario_id", "flashcard_id");

ALTER TABLE "flashcard_reacciones"
    ADD CONSTRAINT "flashcard_reacciones_usuario_id_fkey"
    FOREIGN KEY ("usuario_id") REFERENCES "usuarios"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "flashcard_reacciones"
    ADD CONSTRAINT "flashcard_reacciones_flashcard_id_fkey"
    FOREIGN KEY ("flashcard_id") REFERENCES "flashcards"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
