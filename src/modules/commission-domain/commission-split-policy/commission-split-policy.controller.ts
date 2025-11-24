import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CommissionSplitPolicyService } from './commission-split-policy.service';
import { CreateCommissionSplitPolicyDto } from './dto/create-commission-split-policy.dto';
import { UpdateCommissionSplitPolicyDto } from './dto/update-commission-split-policy.dto';

@Controller('commission-split-policy')
export class CommissionSplitPolicyController {
  constructor(private readonly commissionSplitPolicyService: CommissionSplitPolicyService) {}

  @Post()
  create(@Body() createCommissionSplitPolicyDto: CreateCommissionSplitPolicyDto) {
    return this.commissionSplitPolicyService.create(createCommissionSplitPolicyDto);
  }

  @Get()
  findAll() {
    return this.commissionSplitPolicyService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.commissionSplitPolicyService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCommissionSplitPolicyDto: UpdateCommissionSplitPolicyDto) {
    return this.commissionSplitPolicyService.update(+id, updateCommissionSplitPolicyDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.commissionSplitPolicyService.remove(+id);
  }
}
