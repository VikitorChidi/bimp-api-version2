import { Module } from '@nestjs/common';
import { LoggerModule } from "@common/logger/logger.module";
import { NotificationController } from './notification.controller';
import { NotificationService } from './notification.service';
import {MailService} from "@notification/mail.service";

@Module({
  controllers: [NotificationController],
  providers: [NotificationService, MailService],
  exports: [NotificationService, MailService],
  imports: [LoggerModule],
})
export class NotificationModule {}
