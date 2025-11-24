import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CommissionCalculationService } from './commission-calculation.service';
import { CreateCommissionCalculationDto } from './dto/create-commission-calculation.dto';
import { UpdateCommissionCalculationDto } from './dto/update-commission-calculation.dto';

@Controller('commission-calculation')
export class CommissionCalculationController {
  constructor(private readonly commissionCalculationService: CommissionCalculationService) {}

  @Post()
  create(@Body() createCommissionCalculationDto: CreateCommissionCalculationDto) {
    return this.commissionCalculationService.create(createCommissionCalculationDto);
  }

  @Get()
  findAll() {
    return this.commissionCalculationService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.commissionCalculationService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCommissionCalculationDto: UpdateCommissionCalculationDto) {
    return this.commissionCalculationService.update(+id, updateCommissionCalculationDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.commissionCalculationService.remove(+id);
  }
}
