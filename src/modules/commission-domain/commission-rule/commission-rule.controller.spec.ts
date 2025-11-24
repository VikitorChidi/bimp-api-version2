import { Test, TestingModule } from '@nestjs/testing';
import { CommissionRuleController } from './commission-rule.controller';
import { CommissionRuleService } from './commission-rule.service';

describe('CommissionRuleController', () => {
  let controller: CommissionRuleController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommissionRuleController],
      providers: [CommissionRuleService],
    }).compile();

    controller = module.get<CommissionRuleController>(CommissionRuleController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
