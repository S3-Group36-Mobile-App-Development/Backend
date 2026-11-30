import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CrearProtocoloDto } from './dto/crear-protocolo.dto';
import { ActualizarProtocoloDto } from './dto/actualizar-protocolo.dto';

@Injectable()
export class ProtocolosService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Lista los protocolos visibles para el usuario: los predefinidos por el
   * equipo (usuario_id NULL) más los propios del usuario.
   */
  listarProtocolos(usuarioId: bigint) {
    return this.prisma.protocolo.findMany({
      where: {
        OR: [{ esPredefinido: true }, { usuarioId }],
      },
      include: { pasos: { orderBy: { ordenPaso: 'asc' } } },
      orderBy: [{ esPredefinido: 'desc' }, { id: 'asc' }],
    });
  }

  async obtenerProtocolo(usuarioId: bigint, protocoloId: bigint) {
    const protocolo = await this.prisma.protocolo.findUnique({
      where: { id: protocoloId },
      include: { pasos: { orderBy: { ordenPaso: 'asc' } } },
    });
    if (!protocolo) {
      throw new NotFoundException('Protocolo no encontrado.');
    }
    if (!protocolo.esPredefinido && protocolo.usuarioId !== usuarioId) {
      throw new ForbiddenException('Este protocolo no te pertenece.');
    }
    return protocolo;
  }

  /** Crea un protocolo propio del usuario con sus pasos. */
  crearProtocolo(usuarioId: bigint, dto: CrearProtocoloDto) {
    return this.prisma.protocolo.create({
      data: {
        usuarioId,
        titulo: dto.titulo,
        esPredefinido: false,
        pasos: {
          create: dto.pasos.map((p) => ({
            ordenPaso: p.ordenPaso,
            descripcion: p.descripcion,
          })),
        },
      },
      include: { pasos: { orderBy: { ordenPaso: 'asc' } } },
    });
  }

  /**
   * Reemplaza el título y los pasos de un protocolo propio del usuario.
   * No permite editar protocolos predefinidos ni de otros usuarios.
   * Los pasos se reemplazan por completo dentro de una transacción.
   */
  async actualizarProtocolo(
    usuarioId: bigint,
    protocoloId: bigint,
    dto: ActualizarProtocoloDto,
  ) {
    const protocolo = await this.prisma.protocolo.findUnique({
      where: { id: protocoloId },
      select: { usuarioId: true, esPredefinido: true },
    });
    if (!protocolo) {
      throw new NotFoundException('Protocolo no encontrado.');
    }
    if (protocolo.esPredefinido || protocolo.usuarioId !== usuarioId) {
      throw new ForbiddenException(
        'Solo puedes editar tus propios protocolos.',
      );
    }

    return this.prisma.$transaction(async (tx) => {
      // Borra los pasos actuales y crea los nuevos.
      await tx.pasoProtocolo.deleteMany({ where: { protocoloId } });
      return tx.protocolo.update({
        where: { id: protocoloId },
        data: {
          titulo: dto.titulo,
          pasos: {
            create: dto.pasos.map((p) => ({
              ordenPaso: p.ordenPaso,
              descripcion: p.descripcion,
            })),
          },
        },
        include: { pasos: { orderBy: { ordenPaso: 'asc' } } },
      });
    });
  }

  async eliminarProtocolo(usuarioId: bigint, protocoloId: bigint) {
    const protocolo = await this.prisma.protocolo.findUnique({
      where: { id: protocoloId },
      select: { usuarioId: true, esPredefinido: true },
    });
    if (!protocolo) {
      throw new NotFoundException('Protocolo no encontrado.');
    }
    if (protocolo.esPredefinido || protocolo.usuarioId !== usuarioId) {
      throw new ForbiddenException(
        'Solo puedes eliminar tus propios protocolos.',
      );
    }
    await this.prisma.protocolo.delete({ where: { id: protocoloId } });
    return { eliminado: true };
  }

  /** Registra que el usuario vio un protocolo (para el tab Actividad). */
  async registrarVista(usuarioId: bigint, protocoloId: bigint) {
    const protocolo = await this.prisma.protocolo.findUnique({
      where: { id: protocoloId },
      select: { id: true, usuarioId: true, esPredefinido: true },
    });
    if (!protocolo) {
      throw new NotFoundException('Protocolo no encontrado.');
    }
    if (!protocolo.esPredefinido && protocolo.usuarioId !== usuarioId) {
      throw new ForbiddenException('Este protocolo no te pertenece.');
    }
    return this.prisma.protocoloVista.create({
      data: { usuarioId, protocoloId },
    });
  }

  async analitica() {
    const conteos = await this.prisma.protocoloVista.groupBy({
      by: ['protocoloId'],
      _count: { _all: true },
    });
    const protocolos = await this.prisma.protocolo.findMany({
      where: { id: { in: conteos.map((c) => c.protocoloId) } },
      select: { id: true, titulo: true, esPredefinido: true },
    });
    const porId = new Map(protocolos.map((p) => [p.id.toString(), p]));

    const predefinidos: { titulo: string; vistas: number }[] = [];
    let vistasPersonalizados = 0;
    for (const c of conteos) {
      const p = porId.get(c.protocoloId.toString());
      if (!p) continue;
      if (p.esPredefinido) {
        predefinidos.push({ titulo: p.titulo, vistas: c._count._all });
      } else {
        vistasPersonalizados += c._count._all;
      }
    }
    predefinidos.sort((a, b) => b.vistas - a.vistas);

    const totalVistas =
      predefinidos.reduce((s, p) => s + p.vistas, 0) + vistasPersonalizados;
    return { totalVistas, vistasPersonalizados, predefinidos };
  }
}
