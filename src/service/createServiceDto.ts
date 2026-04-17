import { IsString, IsNumber, Min, Max, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateServiceDto {
  @ApiProperty({ example: 'Gel Nails' })
  @IsString()
  @Length(3, 50)
  name!: string;

  @ApiProperty({ example: 60 })
  @IsNumber()
  @Min(1)
  @Max(600)
  duration!: number;

  @ApiProperty({ example: 25 })
  @IsNumber()
  @Min(1)
  price!: number;
}
