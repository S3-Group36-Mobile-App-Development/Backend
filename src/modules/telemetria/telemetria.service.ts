import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { RegistrarEventoDto } from './dto/registrar-evento.dto';

@Injectable()
export class TelemetriaService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Registra un evento de telemetría de la app. El usuarioId puede venir del
   * JWT (si hay sesión) o del cuerpo (p. ej. crashes anónimos).
   */
  registrarEvento(dto: RegistrarEventoDto, usuarioIdAuth?: bigint) {
    const usuarioId =
      usuarioIdAuth ??
      (dto.usuarioId !== undefined ? BigInt(dto.usuarioId) : null);

    return this.prisma.eventoTelemetriaApp.create({
      data: {
        usuarioId,
        plataforma: dto.plataforma,
        tipoEvento: dto.tipoEvento,
        nombrePantalla: dto.nombrePantalla,
        metadata:
          dto.metadata !== undefined
            ? (dto.metadata as Prisma.InputJsonValue)
            : undefined,
      },
    });
  }

  /**
   * Cuenta cuántas veces se ha usado cada botón del home (eventos de uso de
   * funcionalidad), de forma global para todos los usuarios.
   */
  async contarUsoBotones() {
    const grupos = await this.prisma.eventoTelemetriaApp.groupBy({
      by: ['nombrePantalla'],
      where: {
        tipoEvento: 'uso_funcionalidad',
        nombrePantalla: { not: null },
      },
      _count: { _all: true },
      orderBy: { _count: { nombrePantalla: 'desc' } },
    });

    return grupos.map((grupo) => ({
      nombrePantalla: grupo.nombrePantalla,
      total: grupo._count._all,
    }));
  }

  /**
   * Borra todos los eventos de uso de funcionalidad para reiniciar el conteo
   * de los botones del home a cero.
   */
  async reiniciarUsoBotones() {
    const resultado = await this.prisma.eventoTelemetriaApp.deleteMany({
      where: { tipoEvento: 'uso_funcionalidad' },
    });

    return { borrados: resultado.count };
  }
}
