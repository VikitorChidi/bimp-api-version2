import { Module } from '@nestjs/common';
import { CommissionRuleService } from './commission-rule.service';
import { CommissionRuleController } from './commission-rule.controller';

@Module({
  controllers: [CommissionRuleController],
  providers: [CommissionRuleService],
})
export class CommissionRuleModule {}
