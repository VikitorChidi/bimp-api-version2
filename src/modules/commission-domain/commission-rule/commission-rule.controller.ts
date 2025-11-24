import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CommissionRuleService } from './commission-rule.service';
import { CreateCommissionRuleDto } from './dto/create-commission-rule.dto';
import { UpdateCommissionRuleDto } from './dto/update-commission-rule.dto';

@Controller('commission-rule')
export class CommissionRuleController {
  constructor(private readonly commissionRuleService: CommissionRuleService) {}

  @Post()
  create(@Body() createCommissionRuleDto: CreateCommissionRuleDto) {
    return this.commissionRuleService.create(createCommissionRuleDto);
  }

  @Get()
  findAll() {
    return this.commissionRuleService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.commissionRuleService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCommissionRuleDto: UpdateCommissionRuleDto) {
    return this.commissionRuleService.update(+id, updateCommissionRuleDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.commissionRuleService.remove(+id);
  }
}
