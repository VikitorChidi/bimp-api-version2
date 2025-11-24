import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';

export class ForgotPasswordDto {
  @AutoMap(() => String)
  @ApiProperty({
    name: 'email',
    description: 'Email address of the user',
    example: 'example@test.com',
    type: String,
    required: true,
  })
  email: string;
}
