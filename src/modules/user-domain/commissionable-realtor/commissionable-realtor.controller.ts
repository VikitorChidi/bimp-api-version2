import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CommissionableRealtorService } from './commissionable-realtor.service';
import { CreateCommissionableRealtorDto } from './dto/create-commissionable-realtor.dto';
import { UpdateCommissionableRealtorDto } from './dto/update-commissionable-realtor.dto';

@Controller('commissionable-realtor')
export class CommissionableRealtorController {
  constructor(private readonly commissionableRealtorService: CommissionableRealtorService) {}

  @Post()
  create(@Body() createCommissionableRealtorDto: CreateCommissionableRealtorDto) {
    return this.commissionableRealtorService.create(createCommissionableRealtorDto);
  }

  @Get()
  findAll() {
    return this.commissionableRealtorService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.commissionableRealtorService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCommissionableRealtorDto: UpdateCommissionableRealtorDto) {
    return this.commissionableRealtorService.update(+id, updateCommissionableRealtorDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.commissionableRealtorService.remove(+id);
  }
}
