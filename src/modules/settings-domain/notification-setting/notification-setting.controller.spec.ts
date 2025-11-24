import { Test, TestingModule } from '@nestjs/testing';
import { NotificationSettingController } from './notification-setting.controller';
import { NotificationSettingService } from './notification-setting.service';

describe('NotificationSettingController', () => {
  let controller: NotificationSettingController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotificationSettingController],
      providers: [NotificationSettingService],
    }).compile();

    controller = module.get<NotificationSettingController>(NotificationSettingController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
