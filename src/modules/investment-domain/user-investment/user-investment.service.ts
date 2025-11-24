import { Injectable } from '@nestjs/common';
import { CreateUserInvestmentDto } from './dto/create-user-investment.dto';
import { UpdateUserInvestmentDto } from './dto/update-user-investment.dto';

@Injectable()
export class UserInvestmentService {
  create(createUserInvestmentDto: CreateUserInvestmentDto) {
    return 'This action adds a new userInvestment';
  }

  findAll() {
    return `This action returns all userInvestment`;
  }

  findOne(id: number) {
    return `This action returns a #${id} userInvestment`;
  }

  update(id: number, updateUserInvestmentDto: UpdateUserInvestmentDto) {
    return `This action updates a #${id} userInvestment`;
  }

  remove(id: number) {
    return `This action removes a #${id} userInvestment`;
  }
}
