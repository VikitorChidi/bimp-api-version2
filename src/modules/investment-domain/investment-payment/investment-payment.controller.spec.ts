import { Test, TestingModule } from '@nestjs/testing';
import { InvestmentPaymentController } from './investment-payment.controller';
import { InvestmentPaymentService } from './investment-payment.service';

describe('InvestmentPaymentController', () => {
  let controller: InvestmentPaymentController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [InvestmentPaymentController],
      providers: [InvestmentPaymentService],
    }).compile();

    controller = module.get<InvestmentPaymentController>(InvestmentPaymentController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
