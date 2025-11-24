import { Test, TestingModule } from '@nestjs/testing';
import { CommissionPromotionService } from './commission-promotion.service';

describe('CommissionPromotionService', () => {
  let service: CommissionPromotionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CommissionPromotionService],
    }).compile();

    service = module.get<CommissionPromotionService>(CommissionPromotionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
