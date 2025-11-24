import { PartialType } from '@nestjs/mapped-types';
import { CreateCommissionCalculationDto } from './create-commission-calculation.dto';

export class UpdateCommissionCalculationDto extends PartialType(CreateCommissionCalculationDto) {}
