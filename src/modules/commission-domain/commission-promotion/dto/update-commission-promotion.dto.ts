import { PartialType } from '@nestjs/mapped-types';
import { CreateCommissionPromotionDto } from './create-commission-promotion.dto';

export class UpdateCommissionPromotionDto extends PartialType(CreateCommissionPromotionDto) {}
