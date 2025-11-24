import { Test, TestingModule } from '@nestjs/testing';
import { GeneratedDocumentService } from './generated-document.service';

describe('GeneratedDocumentService', () => {
  let service: GeneratedDocumentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GeneratedDocumentService],
    }).compile();

    service = module.get<GeneratedDocumentService>(GeneratedDocumentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
