import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CommissionPromotionService } from './commission-promotion.service';
import { CreateCommissionPromotionDto } from './dto/create-commission-promotion.dto';
import { UpdateCommissionPromotionDto } from './dto/update-commission-promotion.dto';

@Controller('commission-promotion')
export class CommissionPromotionController {
  constructor(private readonly commissionPromotionService: CommissionPromotionService) {}

  @Post()
  create(@Body() createCommissionPromotionDto: CreateCommissionPromotionDto) {
    return this.commissionPromotionService.create(createCommissionPromotionDto);
  }

  @Get()
  findAll() {
    return this.commissionPromotionService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.commissionPromotionService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCommissionPromotionDto: UpdateCommissionPromotionDto) {
    return this.commissionPromotionService.update(+id, updateCommissionPromotionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.commissionPromotionService.remove(+id);
  }
}
