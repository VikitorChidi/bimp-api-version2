import { Module } from '@nestjs/common';
import { InvestmentPaymentService } from './investment-payment.service';
import { InvestmentPaymentController } from './investment-payment.controller';

@Module({
  controllers: [InvestmentPaymentController],
  providers: [InvestmentPaymentService],
})
export class InvestmentPaymentModule {}
