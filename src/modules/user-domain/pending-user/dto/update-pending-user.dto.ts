import { PartialType } from '@nestjs/mapped-types';
import { CreatePendingUserDto } from './create-pending-user.dto';

export class UpdatePendingUserDto extends PartialType(CreatePendingUserDto) {}
