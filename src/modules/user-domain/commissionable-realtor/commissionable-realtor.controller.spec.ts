import { Test, TestingModule } from '@nestjs/testing';
import { CommissionableRealtorController } from './commissionable-realtor.controller';
import { CommissionableRealtorService } from './commissionable-realtor.service';

describe('CommissionableRealtorController', () => {
  let controller: CommissionableRealtorController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommissionableRealtorController],
      providers: [CommissionableRealtorService],
    }).compile();

    controller = module.get<CommissionableRealtorController>(CommissionableRealtorController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
