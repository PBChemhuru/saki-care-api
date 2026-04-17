import { IsString, Length, IsEmail, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class updateCustomerDto {
  @ApiProperty({ example: 'John Doe' })
  @IsOptional()
  @IsString()
  @Length(3, 50)
  name!: string;

  @ApiProperty({ example: '+1234567890' })
  @IsOptional()
  @IsString()
  @Length(10, 20)
  phoneNumber!: string;

  @ApiProperty({ example: 'john.doe@example.com' })
  @IsOptional()
  @IsEmail()
  @Length(3, 100)
  email?: string;
}
