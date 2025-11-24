import { Test, TestingModule } from '@nestjs/testing';
import { CommissionCalculationController } from './commission-calculation.controller';
import { CommissionCalculationService } from './commission-calculation.service';

describe('CommissionCalculationController', () => {
  let controller: CommissionCalculationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommissionCalculationController],
      providers: [CommissionCalculationService],
    }).compile();

    controller = module.get<CommissionCalculationController>(CommissionCalculationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
