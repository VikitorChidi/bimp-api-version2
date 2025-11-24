import { Module } from "@nestjs/common";
import { SecurityModule } from "@security/security.module";
import { StorageModule } from "@storage/storage.module";
import { IntegrationModule } from "@integration/integration.module";
import { NotificationModule } from "@notification/notification.module";
import { MultiTenancyModule } from './multi-tenancy-domain/multi-tenancy.module';
import { UserDomainModule } from './user-domain/user-domain.module';
import { ProductDomainModule } from './product-domain/product-domain.module';
import { FinancialDomainModule } from './financial-domain/financial-domain.module';
import { InvestmentDomainModule } from './investment-domain/investment-domain.module';
import { DocumentDomainModule } from './document-domain/document-domain.module';
import { SettingsDomainModule } from './settings-domain/settings-domain.module';
import { CommissionDomainModule } from './commission-domain/commission-domain.module';

@Module({
  imports: [SecurityModule, StorageModule, IntegrationModule, NotificationModule, MultiTenancyModule, UserDomainModule, ProductDomainModule, FinancialDomainModule, InvestmentDomainModule, DocumentDomainModule, SettingsDomainModule, CommissionDomainModule]
})
export class ModulesModule {}
