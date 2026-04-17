import { IsString, Length, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateTechnicianDto {
  @ApiProperty({ example: 'Jane Doe' })
  @IsOptional()
  @IsString()
  @Length(3, 50)
  name?: string;
}
