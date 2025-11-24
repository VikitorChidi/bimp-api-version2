import { CreatePermission1739650579977 } from "@database/migrations/1739650579977-create_permission";
import { CreateRole1739650681179 } from "@database/migrations/1739650681179-create_role";
import {
  CreateRolePermissionJoinTable1739650871920
} from "@database/migrations/1739650871920-create_role_permission_join_table";
import { CreateRoleProfileFk1754554044700 } from "@database/migrations/1754554044700-create_role_profile_fk";
import { CreateAuthTable1754555100000 } from "@database/migrations/1754555100000-create_auth_table";
import { CreateFilesTable1754555300000 } from "@database/migrations/1754555300000-create_files_table";
import { CreateUserTable1739614413538 } from "@database/migrations/1739614413538-create_user_table";
import { CreateAgencyTable1754555400000 } from "@database/migrations/1754555400000-create_agency_table";
import { CreateWalletTable1754555500000 } from "@database/migrations/1754555500000-create_wallet_table";
import { CreateTransactionTable1754555600000 } from "@database/migrations/1754555600000-create_transaction_table";
import { CreateProductTable1754555700000 } from "@database/migrations/1754555700000-create_product_table";
import { CreatePaymentPlanTable1754555800000 } from "@database/migrations/1754555800000-create_payment_plan_table";
import { CreateSaleTable1754555900000 } from "@database/migrations/1754555900000-create_sale_table";
import { CreatePaymentTable1754556000000 } from "@database/migrations/1754556000000-create_payment_table";
import { CreateCommissionTable1754556100000 } from "@database/migrations/1754556100000-create_commission_table";
import { CreateCommissionableRealtorTable1754556200000 } from "@database/migrations/1754556200000-create_commissionable_realtor_table";
import { CreateCommissionRuleTable1754556300000 } from "@database/migrations/1754556300000-create_commission_rule_table";
import { CreateCommissionSplitPolicyTable1754556400000 } from "@database/migrations/1754556400000-create_commission_split_policy_table";
import { CreateCommissionPromotionTable1754556500000 } from "@database/migrations/1754556500000-create_commission_promotion_table";
import { CreateCommissionCalculationTable1754556600000 } from "@database/migrations/1754556600000-create_commission_calculation_table";
import { CreateInvestmentTable1754556700000 } from "@database/migrations/1754556700000-create_investment_table";
import { CreateUserInvestmentTable1754556800000 } from "@database/migrations/1754556800000-create_user_investment_table";
import { CreateInvestmentPaymentTable1754556900000 } from "@database/migrations/1754556900000-create_investment_payment_table";
import { CreateNotificationTable1754557000000 } from "@database/migrations/1754557000000-create_notification_table";
import { CreateNotificationSettingTable1754557100000 } from "@database/migrations/1754557100000-create_notification_setting_table";
import { CreateScheduleTable1754557200000 } from "@database/migrations/1754557200000-create_schedule_table";
import { CreateRequestTable1754557300000 } from "@database/migrations/1754557300000-create_request_table";
import { CreateSettingTable1754557400000 } from "@database/migrations/1754557400000-create_setting_table";
import { CreateDocumentTemplateTable1754557500000 } from "@database/migrations/1754557500000-create_document_template_table";
import { CreateGeneratedDocumentTable1754557600000 } from "@database/migrations/1754557600000-create_generated_document_table";
import { CreateEmailLogTable1754557700000 } from "@database/migrations/1754557700000-create_email_log_table";
import { CreateProductPriceHistoryTable1754557800000 } from "@database/migrations/1754557800000-create_product_price_history_table";

export default [
  // Base tables (no dependencies)
  CreatePermission1739650579977,
  CreateRole1739650681179,
  CreateRolePermissionJoinTable1739650871920,
  CreateFilesTable1754555300000,
  CreateAgencyTable1754555400000,

  // User table (depends on files for profile image)
  CreateUserTable1739614413538,

  // Auth table (depends on users)
  CreateAuthTable1754555100000,

  // Role profile FK (depends on roles and profiles)
  CreateRoleProfileFk1754554044700,

  // Financial domain (depends on users and agencies)
  CreateWalletTable1754555500000,
  CreateTransactionTable1754555600000,

  // Product domain
  CreateProductTable1754555700000,
  CreatePaymentPlanTable1754555800000,
  CreateProductPriceHistoryTable1754557800000,

  // Sales domain (depends on products, payment plans, users)
  CreateSaleTable1754555900000,
  CreatePaymentTable1754556000000,

  // Commission domain
  CreateCommissionableRealtorTable1754556200000,
  CreateCommissionTable1754556100000,
  CreateCommissionRuleTable1754556300000,
  CreateCommissionSplitPolicyTable1754556400000,
  CreateCommissionPromotionTable1754556500000,
  CreateCommissionCalculationTable1754556600000,

  // Investment domain
  CreateInvestmentTable1754556700000,
  CreateUserInvestmentTable1754556800000,
  CreateInvestmentPaymentTable1754556900000,

  // Notification and settings domain
  CreateNotificationTable1754557000000,
  CreateNotificationSettingTable1754557100000,
  CreateScheduleTable1754557200000,
  CreateRequestTable1754557300000,
  CreateSettingTable1754557400000,

  // Document domain
  CreateDocumentTemplateTable1754557500000,
  CreateGeneratedDocumentTable1754557600000,
  CreateEmailLogTable1754557700000,
];
