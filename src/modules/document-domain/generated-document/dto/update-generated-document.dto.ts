import { PartialType } from '@nestjs/mapped-types';
import { CreateGeneratedDocumentDto } from './create-generated-document.dto';

export class UpdateGeneratedDocumentDto extends PartialType(CreateGeneratedDocumentDto) {}
