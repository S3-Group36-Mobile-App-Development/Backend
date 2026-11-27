import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { FlashcardsService } from './flashcards.service';
import { ReaccionDto } from './dto/reaccion.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('Flashcards')
@Controller({ path: 'flashcards', version: '1' })
export class FlashcardsController {
  constructor(private readonly flashcardsService: FlashcardsService) {}

  // --- Nivel 1: temas (menú) ---

  @Public()
  @Get('temas')
  @ApiOperation({
    summary: 'Menú de temas de flashcards (con suma de likes/dislikes).',
  })
  @ApiQuery({ name: 'categoria', required: false })
  listarTemas(@Query('categoria') categoria?: string) {
    return this.flashcardsService.listarTemas(categoria);
  }

  @Public()
  @Get('temas/:id')
  @ApiOperation({ summary: 'Detalle de un tema con todas sus cards.' })
  obtenerTema(@Param('id', ParseIntPipe) id: number) {
    return this.flashcardsService.obtenerTema(BigInt(id));
  }

  @Public()
  @Get('categorias')
  @ApiOperation({ summary: 'Categorías de flashcards disponibles.' })
  listarCategorias() {
    return this.flashcardsService.listarCategorias();
  }

  @Public()
  @Get('analitica')
  @ApiOperation({
    summary: 'Resumen por tema (totales) y por card (desglose) para el tablero.',
  })
  analitica() {
    return this.flashcardsService.analitica();
  }

  @ApiBearerAuth()
  @Get('reacciones')
  @ApiOperation({
    summary: 'Historial de reacciones (like/dislike) del usuario.',
  })
  listarReacciones(@CurrentUser('usuarioId') usuarioId: bigint) {
    return this.flashcardsService.listarReacciones(usuarioId);
  }

  // --- Nivel 2: cards ---

  @Public()
  @Get()
  @ApiOperation({ summary: 'Catálogo plano de todas las cards.' })
  listar() {
    return this.flashcardsService.listar();
  }

  @ApiBearerAuth()
  @Post(':id/vistas')
  @ApiOperation({ summary: 'Registrar que el usuario vio una flashcard.' })
  registrarVista(
    @CurrentUser('usuarioId') usuarioId: bigint,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.flashcardsService.registrarVista(usuarioId, BigInt(id));
  }

  @ApiBearerAuth()
  @Put(':id/reaccion')
  @ApiOperation({
    summary: 'Poner o cambiar la reacción (like/dislike) a una card.',
  })
  reaccionar(
    @CurrentUser('usuarioId') usuarioId: bigint,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ReaccionDto,
  ) {
    return this.flashcardsService.reaccionar(usuarioId, BigInt(id), dto.tipo);
  }

  @ApiBearerAuth()
  @Delete(':id/reaccion')
  @ApiOperation({ summary: 'Quitar la reacción del usuario a una card.' })
  quitarReaccion(
    @CurrentUser('usuarioId') usuarioId: bigint,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.flashcardsService.quitarReaccion(usuarioId, BigInt(id));
  }
}
