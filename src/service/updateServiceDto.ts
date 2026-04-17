import {
  IsOptional,
  IsString,
  IsNumber,
  Min,
  Max,
  Length,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateServiceDto {
  @ApiProperty({ example: 'Gel Nails' })
  @IsOptional()
  @IsString()
  @Length(3, 50)
  name?: string;

  @ApiProperty({ example: 60 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(600)
  duration?: number;

  @ApiProperty({ example: 25 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  price?: number;
}
