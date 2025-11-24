import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { GeneratedDocumentService } from './generated-document.service';
import { CreateGeneratedDocumentDto } from './dto/create-generated-document.dto';
import { UpdateGeneratedDocumentDto } from './dto/update-generated-document.dto';

@Controller('generated-document')
export class GeneratedDocumentController {
  constructor(private readonly generatedDocumentService: GeneratedDocumentService) {}

  @Post()
  create(@Body() createGeneratedDocumentDto: CreateGeneratedDocumentDto) {
    return this.generatedDocumentService.create(createGeneratedDocumentDto);
  }

  @Get()
  findAll() {
    return this.generatedDocumentService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.generatedDocumentService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateGeneratedDocumentDto: UpdateGeneratedDocumentDto) {
    return this.generatedDocumentService.update(+id, updateGeneratedDocumentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.generatedDocumentService.remove(+id);
  }
}
