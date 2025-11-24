import { ApiProperty } from '@nestjs/swagger';
import { AutoMap } from '@automapper/classes';

export class PaystackCallbackDto {
  @AutoMap(() => String)
  @ApiProperty({
    name: 'reference',
    type: String,
  })
  reference: string;
}
