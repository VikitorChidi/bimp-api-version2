import { Module } from '@nestjs/common';
import { LoggerModule } from '@common/logger/logger.module';
import { HttpModule } from '@nestjs/axios';
import { PaystackService } from './paystack/paystack.service';

@Module({
  providers: [ PaystackService],
  exports: [PaystackService],
  imports: [LoggerModule, HttpModule]
})
export class IntegrationModule {}
