import { Module } from '@nestjs/common';
import { AgencyService } from './agency.service';
import { AgencyController } from './agency.controller';
import {TypeOrmModule} from "@nestjs/typeorm";
import {Agency} from "@multi-tenancy/agency/entities/agency.entity";
import {AgencyMapperService} from "@multi-tenancy/agency/mapper/mapper.service";
import {AgencyValidationService} from "@multi-tenancy/agency/validation/validation.service";
import {RedisModule} from "@database/redis/redis.module";

@Module({
  controllers: [AgencyController],
  providers: [AgencyService, AgencyMapperService, AgencyValidationService],
  imports: [TypeOrmModule.forFeature([Agency]), RedisModule]
})
export class AgencyModule {}
