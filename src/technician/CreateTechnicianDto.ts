import { IsString, Length, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTechnicianDto {
  @ApiProperty({ example: 'Jane Doe' })
  @IsOptional()
  @IsString()
  @Length(3, 50)
  name!: string;

  @ApiProperty({ example: '+1234567890' })
  @IsString()
  @Length(10, 20)
  phoneNumber!: string;
}
