import { Injectable } from '@nestjs/common';
import { CreateGeneratedDocumentDto } from './dto/create-generated-document.dto';
import { UpdateGeneratedDocumentDto } from './dto/update-generated-document.dto';

@Injectable()
export class GeneratedDocumentService {
  create(createGeneratedDocumentDto: CreateGeneratedDocumentDto) {
    return 'This action adds a new generatedDocument';
  }

  findAll() {
    return `This action returns all generatedDocument`;
  }

  findOne(id: number) {
    return `This action returns a #${id} generatedDocument`;
  }

  update(id: number, updateGeneratedDocumentDto: UpdateGeneratedDocumentDto) {
    return `This action updates a #${id} generatedDocument`;
  }

  remove(id: number) {
    return `This action removes a #${id} generatedDocument`;
  }
}
