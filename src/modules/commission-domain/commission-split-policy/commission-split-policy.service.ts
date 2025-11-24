import { Injectable } from '@nestjs/common';
import { CreateCommissionSplitPolicyDto } from './dto/create-commission-split-policy.dto';
import { UpdateCommissionSplitPolicyDto } from './dto/update-commission-split-policy.dto';

@Injectable()
export class CommissionSplitPolicyService {
  create(createCommissionSplitPolicyDto: CreateCommissionSplitPolicyDto) {
    return 'This action adds a new commissionSplitPolicy';
  }

  findAll() {
    return `This action returns all commissionSplitPolicy`;
  }

  findOne(id: number) {
    return `This action returns a #${id} commissionSplitPolicy`;
  }

  update(id: number, updateCommissionSplitPolicyDto: UpdateCommissionSplitPolicyDto) {
    return `This action updates a #${id} commissionSplitPolicy`;
  }

  remove(id: number) {
    return `This action removes a #${id} commissionSplitPolicy`;
  }
}
