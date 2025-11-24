import { Module } from '@nestjs/common';
import { CommissionRuleModule } from './commission-rule/commission-rule.module';
import { CommissionSplitPolicyModule } from './commission-split-policy/commission-split-policy.module';
import { CommissionPromotionModule } from './commission-promotion/commission-promotion.module';
import { CommissionCalculationModule } from './commission-calculation/commission-calculation.module';

@Module({
  imports: [CommissionRuleModule, CommissionSplitPolicyModule, CommissionPromotionModule, CommissionCalculationModule]
})
export class CommissionDomainModule {}
