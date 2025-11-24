import { PartialType } from '@nestjs/mapped-types';
import { CreateCommissionableRealtorDto } from './create-commissionable-realtor.dto';

export class UpdateCommissionableRealtorDto extends PartialType(CreateCommissionableRealtorDto) {}
