import { Test, TestingModule } from '@nestjs/testing';
import { GeneratedDocumentController } from './generated-document.controller';
import { GeneratedDocumentService } from './generated-document.service';

describe('GeneratedDocumentController', () => {
  let controller: GeneratedDocumentController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GeneratedDocumentController],
      providers: [GeneratedDocumentService],
    }).compile();

    controller = module.get<GeneratedDocumentController>(GeneratedDocumentController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
