import { Test, TestingModule } from '@nestjs/testing';
import { CommissionableRealtorService } from './commissionable-realtor.service';

describe('CommissionableRealtorService', () => {
  let service: CommissionableRealtorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CommissionableRealtorService],
    }).compile();

    service = module.get<CommissionableRealtorService>(CommissionableRealtorService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
