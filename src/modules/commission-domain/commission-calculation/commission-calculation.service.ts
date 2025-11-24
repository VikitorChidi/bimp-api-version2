import { Injectable } from '@nestjs/common';
import { CreateCommissionCalculationDto } from './dto/create-commission-calculation.dto';
import { UpdateCommissionCalculationDto } from './dto/update-commission-calculation.dto';

@Injectable()
export class CommissionCalculationService {
  create(createCommissionCalculationDto: CreateCommissionCalculationDto) {
    return 'This action adds a new commissionCalculation';
  }

  findAll() {
    return `This action returns all commissionCalculation`;
  }

  findOne(id: number) {
    return `This action returns a #${id} commissionCalculation`;
  }

  update(id: number, updateCommissionCalculationDto: UpdateCommissionCalculationDto) {
    return `This action updates a #${id} commissionCalculation`;
  }

  remove(id: number) {
    return `This action removes a #${id} commissionCalculation`;
  }
}
