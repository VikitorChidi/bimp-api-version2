import { Injectable } from '@nestjs/common';
import { CreatePendingUserDto } from './dto/create-pending-user.dto';
import { UpdatePendingUserDto } from './dto/update-pending-user.dto';

@Injectable()
export class PendingUserService {
  create(createPendingUserDto: CreatePendingUserDto) {
    return 'This action adds a new pendingUser';
  }

  findAll() {
    return `This action returns all pendingUser`;
  }

  findOne(id: number) {
    return `This action returns a #${id} pendingUser`;
  }

  update(id: number, updatePendingUserDto: UpdatePendingUserDto) {
    return `This action updates a #${id} pendingUser`;
  }

  remove(id: number) {
    return `This action removes a #${id} pendingUser`;
  }
}
