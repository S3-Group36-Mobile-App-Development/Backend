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

  // -------------------------------------------------------------------------
  // Nivel 1: temas (menú principal)
  // -------------------------------------------------------------------------

  /**
   * Lista los temas (el menú), opcionalmente filtrados por categoría.
   * Cada tema incluye la suma de likes/dislikes de sus cards.
   */
  async listarTemas(categoria?: string) {
    const temas = await this.prisma.flashcardTema.findMany({
      where: categoria ? { categoria } : undefined,
      orderBy: [{ categoria: 'asc' }, { id: 'asc' }],
      include: {
        cards: { select: { likeCount: true, dislikeCount: true } },
      },
    });

    return temas.map((t) => {
      const totalLikes = t.cards.reduce((s, c) => s + c.likeCount, 0);
      const totalDislikes = t.cards.reduce((s, c) => s + c.dislikeCount, 0);
      return {
        id: t.id,
        titulo: t.titulo,
        categoria: t.categoria,
        iconType: t.iconType,
        cardsCount: t.cards.length,
        totalLikes,
        totalDislikes,
      };
    });
  }

  /** Un tema con todas sus cards (para la pantalla de detalle / pager). */
  async obtenerTema(temaId: bigint) {
    const tema = await this.prisma.flashcardTema.findUnique({
      where: { id: temaId },
      include: { cards: { orderBy: { id: 'asc' } } },
    });
    if (!tema) {
      throw new NotFoundException('Tema de flashcards no encontrado.');
    }
    return tema;
  }

  /** Lista las categorías disponibles (a nivel de tema). */
  async listarCategorias() {
    const rows = await this.prisma.flashcardTema.findMany({
      distinct: ['categoria'],
      select: { categoria: true },
      orderBy: { categoria: 'asc' },
    });
    return rows.map((r) => r.categoria);
  }

  // -------------------------------------------------------------------------
  // Nivel 2: cards
  // -------------------------------------------------------------------------

  /** Catálogo plano de todas las cards (incluye su temaId). */
  listar() {
    return this.prisma.flashcard.findMany({ orderBy: { id: 'asc' } });
  }

  /** Registra que el usuario vio una card. */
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

  // -------------------------------------------------------------------------
  // Reacciones (por card)
  // -------------------------------------------------------------------------

  /**
   * Pone o cambia la reacción (LIKE/DISLIKE) del usuario a una card.
   * Una sola reacción por usuario+card: si ya existía, se actualiza.
   * Mantiene los contadores agregados consistentes dentro de una transacción.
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
        where: { usuarioId_flashcardId: { usuarioId, flashcardId } },
      });

      const reaccion = await tx.flashcardReaccion.upsert({
        where: { usuarioId_flashcardId: { usuarioId, flashcardId } },
        create: { usuarioId, flashcardId, tipo: nuevoTipo },
        update: { tipo: nuevoTipo },
      });

      if (!previa) {
        await this.ajustarContadores(tx, flashcardId, nuevoTipo, 1);
      } else if (previa.tipo !== nuevoTipo) {
        await this.ajustarContadores(tx, flashcardId, previa.tipo, -1);
        await this.ajustarContadores(tx, flashcardId, nuevoTipo, 1);
      }

      return reaccion;
    });
  }

  /** Quita la reacción del usuario (vuelve a "sin reacción"). */
  async quitarReaccion(usuarioId: bigint, flashcardId: bigint) {
    return this.prisma.$transaction(async (tx) => {
      const previa = await tx.flashcardReaccion.findUnique({
        where: { usuarioId_flashcardId: { usuarioId, flashcardId } },
      });

      if (!previa) {
        return { removed: false };
      }

      await tx.flashcardReaccion.delete({ where: { id: previa.id } });
      await this.ajustarContadores(tx, flashcardId, previa.tipo, -1);

      return { removed: true };
    });
  }

  /** Historial de reacciones del usuario (incluye la card y su tema). */
  listarReacciones(usuarioId: bigint) {
    return this.prisma.flashcardReaccion.findMany({
      where: { usuarioId },
      orderBy: { actualizadaEn: 'desc' },
      include: { flashcard: { include: { tema: true } } },
    });
  }

  // -------------------------------------------------------------------------
  // Analítica (tablero)
  // -------------------------------------------------------------------------

  /**
   * Resumen para el tablero: por cada tema, el total de likes/dislikes
   * (sumando sus cards) y el desglose por card.
   */
  async analitica() {
    const temas = await this.prisma.flashcardTema.findMany({
      orderBy: [{ categoria: 'asc' }, { id: 'asc' }],
      include: { cards: { orderBy: { id: 'asc' } } },
    });

    return temas.map((t) => {
      const totalLikes = t.cards.reduce((s, c) => s + c.likeCount, 0);
      const totalDislikes = t.cards.reduce((s, c) => s + c.dislikeCount, 0);
      return {
        tema: t.titulo,
        categoria: t.categoria,
        totalLikes,
        totalDislikes,
        cards: t.cards.map((c) => ({
          id: c.id,
          titulo: c.titulo,
          likeCount: c.likeCount,
          dislikeCount: c.dislikeCount,
        })),
      };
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
