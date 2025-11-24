import { IsNotEmpty, IsPositive } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { AutoMap } from '@automapper/classes';

export class InitiateTransactionDto {
  @IsNotEmpty({ message: "Order ID is required" })
  @IsPositive({ message: "Order ID must be a positive number" })
  @AutoMap(() => Number)
  @ApiProperty({
    description: 'The unique identifier of the order associated with the transaction',
    example: 123,
    type: Number,
    name: 'orderId',
  })
  orderId: number;
}
