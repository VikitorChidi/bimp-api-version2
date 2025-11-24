import { Test, TestingModule } from '@nestjs/testing';
import { NotificationSettingService } from './notification-setting.service';

describe('NotificationSettingService', () => {
  let service: NotificationSettingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NotificationSettingService],
    }).compile();

    service = module.get<NotificationSettingService>(NotificationSettingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
