import { Test, TestingModule } from '@nestjs/testing';
import { CommissionSplitPolicyController } from './commission-split-policy.controller';
import { CommissionSplitPolicyService } from './commission-split-policy.service';

describe('CommissionSplitPolicyController', () => {
  let controller: CommissionSplitPolicyController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommissionSplitPolicyController],
      providers: [CommissionSplitPolicyService],
    }).compile();

    controller = module.get<CommissionSplitPolicyController>(CommissionSplitPolicyController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
