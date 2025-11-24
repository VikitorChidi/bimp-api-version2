import { Injectable } from '@nestjs/common';
import { CreateInvestmentPaymentDto } from './dto/create-investment-payment.dto';
import { UpdateInvestmentPaymentDto } from './dto/update-investment-payment.dto';

@Injectable()
export class InvestmentPaymentService {
  create(createInvestmentPaymentDto: CreateInvestmentPaymentDto) {
    return 'This action adds a new investmentPayment';
  }

  findAll() {
    return `This action returns all investmentPayment`;
  }

  findOne(id: number) {
    return `This action returns a #${id} investmentPayment`;
  }

  update(id: number, updateInvestmentPaymentDto: UpdateInvestmentPaymentDto) {
    return `This action updates a #${id} investmentPayment`;
  }

  remove(id: number) {
    return `This action removes a #${id} investmentPayment`;
  }
}
