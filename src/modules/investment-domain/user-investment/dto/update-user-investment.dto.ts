import { PartialType } from '@nestjs/mapped-types';
import { CreateUserInvestmentDto } from './create-user-investment.dto';

export class UpdateUserInvestmentDto extends PartialType(CreateUserInvestmentDto) {}
