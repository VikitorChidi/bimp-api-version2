import { PartialType } from '@nestjs/mapped-types';
import { CreateInvestmentPaymentDto } from './create-investment-payment.dto';

export class UpdateInvestmentPaymentDto extends PartialType(CreateInvestmentPaymentDto) {}
