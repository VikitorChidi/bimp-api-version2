import { Injectable } from '@nestjs/common';
import { CreateCommissionableRealtorDto } from './dto/create-commissionable-realtor.dto';
import { UpdateCommissionableRealtorDto } from './dto/update-commissionable-realtor.dto';

@Injectable()
export class CommissionableRealtorService {
  create(createCommissionableRealtorDto: CreateCommissionableRealtorDto) {
    return 'This action adds a new commissionableRealtor';
  }

  findAll() {
    return `This action returns all commissionableRealtor`;
  }

  findOne(id: number) {
    return `This action returns a #${id} commissionableRealtor`;
  }

  update(id: number, updateCommissionableRealtorDto: UpdateCommissionableRealtorDto) {
    return `This action updates a #${id} commissionableRealtor`;
  }

  remove(id: number) {
    return `This action removes a #${id} commissionableRealtor`;
  }
}
