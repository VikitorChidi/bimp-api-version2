import { Module } from '@nestjs/common';
import { PendingUserService } from './pending-user.service';
import { PendingUserController } from './pending-user.controller';

@Module({
  controllers: [PendingUserController],
  providers: [PendingUserService],
})
export class PendingUserModule {}
