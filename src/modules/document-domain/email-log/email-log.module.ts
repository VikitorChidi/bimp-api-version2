import { Module } from '@nestjs/common';
import { EmailLogService } from './email-log.service';
import { EmailLogController } from './email-log.controller';

@Module({
  controllers: [EmailLogController],
  providers: [EmailLogService],
})
export class EmailLogModule {}
