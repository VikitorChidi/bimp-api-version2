import { Test, TestingModule } from '@nestjs/testing';
import { CommissionRuleService } from './commission-rule.service';

describe('CommissionRuleService', () => {
  let service: CommissionRuleService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CommissionRuleService],
    }).compile();

    service = module.get<CommissionRuleService>(CommissionRuleService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
