import { IsString, Length, IsEmail } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCustomerDto {
  @ApiProperty({ example: 'John Doe' })
  @IsString()
  @Length(3, 50)
  name!: string;

  @ApiProperty({ example: '+1234567890' })
  @IsString()
  @Length(10, 20)
  phoneNumber!: string;

  @ApiProperty({ example: 'john.doe@example.com' })
  @IsEmail()
  @Length(3, 100)
  email?: string;
}
