import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { TelemetriaService } from './telemetria.service';
import { RegistrarEventoDto } from './dto/registrar-evento.dto';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('Telemetría')
@Controller({ path: 'telemetria', version: '1' })
export class TelemetriaController {
  constructor(private readonly telemetriaService: TelemetriaService) {}

  @Public()
  @Post('eventos')
  @HttpCode(HttpStatus.ACCEPTED)
  @ApiOperation({
    summary:
      'Registrar un evento de telemetría (vista de pantalla, crash o uso de funcionalidad).',
  })
  registrarEvento(@Body() dto: RegistrarEventoDto) {
    return this.telemetriaService.registrarEvento(dto);
  }

  @Public()
  @Get('uso-botones')
  @ApiOperation({
    summary:
      'Conteo global de usos de los botones del home (eventos de uso de funcionalidad), agrupado por pantalla.',
  })
  contarUsoBotones() {
    return this.telemetriaService.contarUsoBotones();
  }

  @Public()
  @Delete('uso-botones')
  @ApiOperation({
    summary:
      'Reinicia a cero el conteo de usos de botones (borra los eventos de uso de funcionalidad).',
  })
  reiniciarUsoBotones() {
    return this.telemetriaService.reiniciarUsoBotones();
  }
}
