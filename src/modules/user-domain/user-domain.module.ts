import { Module } from '@nestjs/common';
import {ClientModule} from "./client/client.module";
import {PendingUserModule} from "./pending-user/pending-user.module";
import {UserModule} from "./user/user.module";
import {RealtorModule} from "./realtor/realtor.module";
import { CommissionableRealtorModule } from './commissionable-realtor/commissionable-realtor.module';

@Module({
    imports: [ClientModule, PendingUserModule, UserModule, RealtorModule, CommissionableRealtorModule]
})
export class UserDomainModule {}
