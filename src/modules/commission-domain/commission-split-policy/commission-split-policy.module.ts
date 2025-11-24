import { Module } from '@nestjs/common';
import { CommissionSplitPolicyService } from './commission-split-policy.service';
import { CommissionSplitPolicyController } from './commission-split-policy.controller';

@Module({
  controllers: [CommissionSplitPolicyController],
  providers: [CommissionSplitPolicyService],
})
export class CommissionSplitPolicyModule {}
