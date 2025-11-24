import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { InvestmentPaymentService } from './investment-payment.service';
import { CreateInvestmentPaymentDto } from './dto/create-investment-payment.dto';
import { UpdateInvestmentPaymentDto } from './dto/update-investment-payment.dto';

@Controller('investment-payment')
export class InvestmentPaymentController {
  constructor(private readonly investmentPaymentService: InvestmentPaymentService) {}

  @Post()
  create(@Body() createInvestmentPaymentDto: CreateInvestmentPaymentDto) {
    return this.investmentPaymentService.create(createInvestmentPaymentDto);
  }

  @Get()
  findAll() {
    return this.investmentPaymentService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.investmentPaymentService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateInvestmentPaymentDto: UpdateInvestmentPaymentDto) {
    return this.investmentPaymentService.update(+id, updateInvestmentPaymentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.investmentPaymentService.remove(+id);
  }
}
