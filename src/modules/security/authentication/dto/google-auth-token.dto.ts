import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class GoogleAuthTokenDto {
  @ApiProperty({
    description: 'Google OAuth access token',
    example: 'ya29.a0AfB_byC...',
    required: true
  })
  @IsNotEmpty()
  @IsString()
  accessToken: string;
}
