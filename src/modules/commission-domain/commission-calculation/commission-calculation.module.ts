import { Module } from '@nestjs/common';
import { CommissionCalculationService } from './commission-calculation.service';
import { CommissionCalculationController } from './commission-calculation.controller';

@Module({
  controllers: [CommissionCalculationController],
  providers: [CommissionCalculationService],
})
export class CommissionCalculationModule {}
