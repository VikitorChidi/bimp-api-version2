import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail } from 'class-validator';

export class ResendVerificationOtpDto {
  @AutoMap(() => String)
  @ApiProperty({
    name: 'email',
    required: true,
    type: String,
  })
  @IsEmail()
  email: string;
}
