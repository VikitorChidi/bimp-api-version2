import { Module } from '@nestjs/common';
import { CommissionableRealtorService } from './commissionable-realtor.service';
import { CommissionableRealtorController } from './commissionable-realtor.controller';

@Module({
  controllers: [CommissionableRealtorController],
  providers: [CommissionableRealtorService],
})
export class CommissionableRealtorModule {}
