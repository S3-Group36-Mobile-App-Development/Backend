import { Injectable, NotFoundException } from '@nestjs/common';
import { TipoReaccion } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { ConsentimientoService } from '../../common/services/consentimiento.service';
import { TipoReaccionDto } from './dto/reaccion.dto';

@Injectable()
export class FlashcardsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly consentimiento: ConsentimientoService,
  ) {}

  /** Catálogo de flashcards, opcionalmente filtrado por categoría. */
  listar(categoria?: string) {
    return this.prisma.flashcard.findMany({
      where: categoria ? { categoria } : undefined,
      orderBy: [{ categoria: 'asc' }, { id: 'asc' }],
    });
  }

  /** Lista las categorías disponibles. */
  async listarCategorias() {
    const rows = await this.prisma.flashcard.findMany({
      distinct: ['categoria'],
      select: { categoria: true },
      orderBy: { categoria: 'asc' },
    });
    return rows.map((r) => r.categoria);
  }

  /** Registra que el usuario vio una flashcard (para el tab Actividad). */
  async registrarVista(usuarioId: bigint, flashcardId: bigint) {
    const flashcard = await this.prisma.flashcard.findUnique({
      where: { id: flashcardId },
      select: { id: true },
    });
    if (!flashcard) {
      throw new NotFoundException('Flashcard no encontrada.');
    }
    return this.prisma.flashcardVista.create({
      data: { usuarioId, flashcardId },
    });
  }

  /**
   * Pone o cambia la reacción (LIKE/DISLIKE) del usuario a una flashcard.
   * Una sola reacción por usuario+flashcard: si ya existía, se actualiza.
   * Mantiene los contadores agregados (like_count/dislike_count) consistentes,
   * todo dentro de una transacción.
   */
  async reaccionar(
    usuarioId: bigint,
    flashcardId: bigint,
    tipo: TipoReaccionDto,
  ) {
    await this.consentimiento.asegurarConsentimiento(usuarioId);

    const flashcard = await this.prisma.flashcard.findUnique({
      where: { id: flashcardId },
      select: { id: true },
    });
    if (!flashcard) {
      throw new NotFoundException('Flashcard no encontrada.');
    }

    const nuevoTipo = tipo as unknown as TipoReaccion;

    return this.prisma.$transaction(async (tx) => {
      const previa = await tx.flashcardReaccion.findUnique({
        where: {
          usuarioId_flashcardId: { usuarioId, flashcardId },
        },
      });

      const reaccion = await tx.flashcardReaccion.upsert({
        where: {
          usuarioId_flashcardId: { usuarioId, flashcardId },
        },
        create: { usuarioId, flashcardId, tipo: nuevoTipo },
        update: { tipo: nuevoTipo },
      });

      // Ajuste de contadores según el cambio de estado.
      if (!previa) {
        // No tenía reacción -> suma 1 al nuevo tipo.
        await this.ajustarContadores(tx, flashcardId, nuevoTipo, 1);
      } else if (previa.tipo !== nuevoTipo) {
        // Cambió de tipo -> resta 1 al anterior, suma 1 al nuevo.
        await this.ajustarContadores(tx, flashcardId, previa.tipo, -1);
        await this.ajustarContadores(tx, flashcardId, nuevoTipo, 1);
      }
      // Si previa.tipo === nuevoTipo: no cambia nada en contadores.

      return reaccion;
    });
  }

  /** Quita la reacción del usuario (vuelve a "sin reacción"). */
  async quitarReaccion(usuarioId: bigint, flashcardId: bigint) {
    return this.prisma.$transaction(async (tx) => {
      const previa = await tx.flashcardReaccion.findUnique({
        where: {
          usuarioId_flashcardId: { usuarioId, flashcardId },
        },
      });

      if (!previa) {
        return { removed: false };
      }

      await tx.flashcardReaccion.delete({
        where: { id: previa.id },
      });
      await this.ajustarContadores(tx, flashcardId, previa.tipo, -1);

      return { removed: true };
    });
  }

  /** Historial de reacciones del usuario (qué card le gustó / no le gustó). */
  listarReacciones(usuarioId: bigint) {
    return this.prisma.flashcardReaccion.findMany({
      where: { usuarioId },
      orderBy: { actualizadaEn: 'desc' },
      include: { flashcard: true },
    });
  }

  /** Incrementa/decrementa el contador agregado del tipo indicado. */
  private ajustarContadores(
    tx: Parameters<Parameters<PrismaService['$transaction']>[0]>[0],
    flashcardId: bigint,
    tipo: TipoReaccion,
    delta: number,
  ) {
    const campo = tipo === 'LIKE' ? 'likeCount' : 'dislikeCount';
    return tx.flashcard.update({
      where: { id: flashcardId },
      data: { [campo]: { increment: delta } },
    });
  }
}
