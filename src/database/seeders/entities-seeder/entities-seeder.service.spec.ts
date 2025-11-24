import { Test, TestingModule } from '@nestjs/testing';
import { EntitiesSeederService } from './entities-seeder.service';

describe('AccountSeederService', () => {
  let service: EntitiesSeederService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EntitiesSeederService],
    }).compile();

    service = module.get<EntitiesSeederService>(EntitiesSeederService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
