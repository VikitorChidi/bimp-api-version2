import { Injectable } from '@nestjs/common';
import { CreateCommissionPromotionDto } from './dto/create-commission-promotion.dto';
import { UpdateCommissionPromotionDto } from './dto/update-commission-promotion.dto';

@Injectable()
export class CommissionPromotionService {
  create(createCommissionPromotionDto: CreateCommissionPromotionDto) {
    return 'This action adds a new commissionPromotion';
  }

  findAll() {
    return `This action returns all commissionPromotion`;
  }

  findOne(id: number) {
    return `This action returns a #${id} commissionPromotion`;
  }

  update(id: number, updateCommissionPromotionDto: UpdateCommissionPromotionDto) {
    return `This action updates a #${id} commissionPromotion`;
  }

  remove(id: number) {
    return `This action removes a #${id} commissionPromotion`;
  }
}
