import { Module } from '@nestjs/common';
import { CommissionPromotionService } from './commission-promotion.service';
import { CommissionPromotionController } from './commission-promotion.controller';

@Module({
  controllers: [CommissionPromotionController],
  providers: [CommissionPromotionService],
})
export class CommissionPromotionModule {}
