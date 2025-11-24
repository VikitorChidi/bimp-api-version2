import { Test, TestingModule } from '@nestjs/testing';
import { CommissionSplitPolicyService } from './commission-split-policy.service';

describe('CommissionSplitPolicyService', () => {
  let service: CommissionSplitPolicyService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CommissionSplitPolicyService],
    }).compile();

    service = module.get<CommissionSplitPolicyService>(CommissionSplitPolicyService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
