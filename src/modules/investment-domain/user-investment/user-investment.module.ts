import { Module } from '@nestjs/common';
import { UserInvestmentService } from './user-investment.service';
import { UserInvestmentController } from './user-investment.controller';

@Module({
  controllers: [UserInvestmentController],
  providers: [UserInvestmentService],
})
export class UserInvestmentModule {}
