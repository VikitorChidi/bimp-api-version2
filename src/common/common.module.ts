import { Module } from '@nestjs/common';
import { LoggerModule } from './logger/logger.module';
import { LoggerService } from './logger/logger.service';
import { InterceptorsModule } from './interceptors/interceptors.module';

@Module({
  imports: [LoggerModule, InterceptorsModule],
  providers: [LoggerService],
  exports: [LoggerService]
})
export class CommonModule {}
