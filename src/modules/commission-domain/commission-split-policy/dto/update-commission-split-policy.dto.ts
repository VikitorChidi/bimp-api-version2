import { PartialType } from '@nestjs/mapped-types';
import { CreateCommissionSplitPolicyDto } from './create-commission-split-policy.dto';

export class UpdateCommissionSplitPolicyDto extends PartialType(CreateCommissionSplitPolicyDto) {}
