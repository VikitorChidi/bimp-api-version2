import { Test, TestingModule } from '@nestjs/testing';
import { UserInvestmentController } from './user-investment.controller';
import { UserInvestmentService } from './user-investment.service';

describe('UserInvestmentController', () => {
  let controller: UserInvestmentController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserInvestmentController],
      providers: [UserInvestmentService],
    }).compile();

    controller = module.get<UserInvestmentController>(UserInvestmentController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
