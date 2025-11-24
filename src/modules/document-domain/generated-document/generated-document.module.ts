import { Module } from '@nestjs/common';
import { GeneratedDocumentService } from './generated-document.service';
import { GeneratedDocumentController } from './generated-document.controller';

@Module({
  controllers: [GeneratedDocumentController],
  providers: [GeneratedDocumentService],
})
export class GeneratedDocumentModule {}
