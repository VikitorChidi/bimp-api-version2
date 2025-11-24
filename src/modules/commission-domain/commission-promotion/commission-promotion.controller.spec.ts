import { Test, TestingModule } from '@nestjs/testing';
import { CommissionPromotionController } from './commission-promotion.controller';
import { CommissionPromotionService } from './commission-promotion.service';

describe('CommissionPromotionController', () => {
  let controller: CommissionPromotionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommissionPromotionController],
      providers: [CommissionPromotionService],
    }).compile();

    controller = module.get<CommissionPromotionController>(CommissionPromotionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
