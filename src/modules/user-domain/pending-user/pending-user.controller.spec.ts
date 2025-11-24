import { Test, TestingModule } from '@nestjs/testing';
import { PendingUserController } from './pending-user.controller';
import { PendingUserService } from './pending-user.service';

describe('PendingUserController', () => {
  let controller: PendingUserController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PendingUserController],
      providers: [PendingUserService],
    }).compile();

    controller = module.get<PendingUserController>(PendingUserController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
