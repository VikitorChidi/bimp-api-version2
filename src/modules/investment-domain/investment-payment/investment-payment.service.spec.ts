import { Test, TestingModule } from '@nestjs/testing';
import { InvestmentPaymentService } from './investment-payment.service';

describe('InvestmentPaymentService', () => {
  let service: InvestmentPaymentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [InvestmentPaymentService],
    }).compile();

    service = module.get<InvestmentPaymentService>(InvestmentPaymentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
