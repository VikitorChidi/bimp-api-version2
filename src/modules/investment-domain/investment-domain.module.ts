import { Module } from '@nestjs/common';
import { InvestmentModule } from './investment/investment.module';
import { UserInvestmentModule } from './user-investment/user-investment.module';
import { InvestmentPaymentModule } from './investment-payment/investment-payment.module';

@Module({
  imports: [InvestmentModule, UserInvestmentModule, InvestmentPaymentModule]
})
export class InvestmentDomainModule {}
