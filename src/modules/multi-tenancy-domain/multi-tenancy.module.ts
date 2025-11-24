import { Module } from '@nestjs/common';
import {AgencyModule} from "./agency/agency.module";

@Module({
    imports: [AgencyModule]
})
export class MultiTenancyModule {}
