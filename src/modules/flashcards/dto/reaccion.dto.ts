import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';

export enum TipoReaccionDto {
  LIKE = 'LIKE',
  DISLIKE = 'DISLIKE',
}

export class ReaccionDto {
  @ApiProperty({
    description: 'Tipo de reacción del usuario a la flashcard.',
    enum: TipoReaccionDto,
    example: TipoReaccionDto.LIKE,
  })
  @IsEnum(TipoReaccionDto)
  tipo!: TipoReaccionDto;
}
