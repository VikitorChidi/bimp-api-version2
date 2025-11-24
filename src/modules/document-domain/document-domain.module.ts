import { Module } from '@nestjs/common';
import { DocumentTemplateModule } from './document-template/document-template.module';
import { GeneratedDocumentModule } from './generated-document/generated-document.module';
import { EmailLogModule } from './email-log/email-log.module';

@Module({
  imports: [DocumentTemplateModule, GeneratedDocumentModule, EmailLogModule]
})
export class DocumentDomainModule {}
