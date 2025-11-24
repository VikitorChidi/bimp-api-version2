import { Test, TestingModule } from '@nestjs/testing';
import { UserInvestmentService } from './user-investment.service';

describe('UserInvestmentService', () => {
  let service: UserInvestmentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserInvestmentService],
    }).compile();

    service = module.get<UserInvestmentService>(UserInvestmentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
