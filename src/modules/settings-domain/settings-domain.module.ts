import { Module } from '@nestjs/common';
import { SettingModule } from './setting/setting.module';
import { NotificationSettingModule } from './notification-setting/notification-setting.module';
import { ScheduleModule } from './schedule/schedule.module';
import { RequestModule } from './request/request.module';

@Module({
  imports: [SettingModule, NotificationSettingModule, ScheduleModule, RequestModule]
})
export class SettingsDomainModule {}
