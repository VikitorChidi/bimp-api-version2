import { SeedRoleDto } from '@security/authorization/role/dto/seed-role.dto';
import { UserRole } from '@common/enumerations/user_role.enum';
import { CoreUtils } from '@common/utils/core.utils';
import { State } from '@common/enumerations/state.enum';

/**
 * Seed data for BIMP (Business Investment Management Platform)
 */

// ========================================
// ROLES
// ========================================
export const roles: Array<SeedRoleDto> = [
  { name: UserRole.SUPER_ADMIN, description: 'Super Admin with full system access' },
  { name: UserRole.BUSINESS, description: 'Business/Agency owner with tenant management' },
  { name: UserRole.ADMIN, description: 'Administrator with broad tenant access' },
  { name: UserRole.REALTOR, description: 'Realtor with sales and commission access' },
  { name: UserRole.CLIENT, description: 'Client with purchase and investment access' },
];

// ========================================
// ROOT/GLOBAL USER (Super Admin)
// ========================================
export interface SeedUserDto {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  role: UserRole;
  nationality: string;
  state: State;
  verified: boolean;
  owner: boolean;
  onBoarded: boolean;
}

export const rootUser: SeedUserDto = {
  firstName: 'BIMP',
  lastName: 'Admin',
  email: 'admin@bimp.io',
  phoneNumber: '+2348000000000',
  password: CoreUtils.hashPassword('B!mp@dm1n2024'),
  role: UserRole.SUPER_ADMIN,
  nationality: 'Nigeria',
  state: State.LAGOS,
  verified: true,
  owner: true,
  onBoarded: true,
};

/**
 * Authority-Based Permissions for BIMP Platform
 *
 * These permissions are used as authorities in the ABAC system.
 * Permission names should be clear, descriptive, and follow the pattern: ACTION_RESOURCE
 *
 * Authorities are grouped by domain:
 * - User Management
 * - Agency/Tenant Management
 * - Product Management
 * - Sales Management
 * - Payment Management
 * - Commission Management
 * - Investment Management
 * - Reports & Analytics
 * - Settings Management
 * - Administrative
 */
export const permissions: Array<{ name: string; description: string }> = [

  // ========================================
  // USER MANAGEMENT
  // ========================================
  { name: 'CREATE_USER', description: 'Can create user accounts' },
  { name: 'READ_USER', description: 'Can view user information' },
  { name: 'UPDATE_USER', description: 'Can update user details' },
  { name: 'DELETE_USER', description: 'Can delete user accounts' },
  { name: 'MANAGE_USERS', description: 'Full control over users' },

  // ========================================
  // AGENCY/TENANT MANAGEMENT
  // ========================================
  { name: 'CREATE_AGENCY', description: 'Can create new agencies/tenants' },
  { name: 'READ_AGENCY', description: 'Can view agency information' },
  { name: 'UPDATE_AGENCY', description: 'Can update agency details' },
  { name: 'DELETE_AGENCY', description: 'Can delete agencies' },
  { name: 'MANAGE_AGENCIES', description: 'Full control over agencies' },

  // ========================================
  // PRODUCT MANAGEMENT
  // ========================================
  { name: 'CREATE_PRODUCT', description: 'Can create new products' },
  { name: 'READ_PRODUCT', description: 'Can view product information' },
  { name: 'UPDATE_PRODUCT', description: 'Can update product details' },
  { name: 'DELETE_PRODUCT', description: 'Can delete products' },
  { name: 'MANAGE_PRODUCTS', description: 'Full control over products' },

  // ========================================
  // SALES MANAGEMENT
  // ========================================
  { name: 'CREATE_SALE', description: 'Can create new sales' },
  { name: 'READ_SALE', description: 'Can view sale information' },
  { name: 'UPDATE_SALE', description: 'Can update sale details' },
  { name: 'CANCEL_SALE', description: 'Can cancel sales' },
  { name: 'MANAGE_SALES', description: 'Full control over sales' },

  // ========================================
  // PAYMENT MANAGEMENT
  // ========================================
  { name: 'CREATE_PAYMENT', description: 'Can create payments' },
  { name: 'READ_PAYMENT', description: 'Can view payment information' },
  { name: 'UPDATE_PAYMENT', description: 'Can update payment details' },
  { name: 'APPROVE_PAYMENT', description: 'Can approve payments' },
  { name: 'DECLINE_PAYMENT', description: 'Can decline payments' },
  { name: 'MANAGE_PAYMENTS', description: 'Full control over payments' },

  // ========================================
  // COMMISSION MANAGEMENT
  // ========================================
  { name: 'READ_COMMISSION', description: 'Can view commission information' },
  { name: 'CREATE_COMMISSION_RULE', description: 'Can create commission rules' },
  { name: 'UPDATE_COMMISSION_RULE', description: 'Can update commission rules' },
  { name: 'DELETE_COMMISSION_RULE', description: 'Can delete commission rules' },
  { name: 'APPROVE_COMMISSION', description: 'Can approve commission payouts' },
  { name: 'MANAGE_COMMISSIONS', description: 'Full control over commissions' },

  // ========================================
  // INVESTMENT MANAGEMENT
  // ========================================
  { name: 'CREATE_INVESTMENT', description: 'Can create investment products' },
  { name: 'READ_INVESTMENT', description: 'Can view investment information' },
  { name: 'UPDATE_INVESTMENT', description: 'Can update investment details' },
  { name: 'DELETE_INVESTMENT', description: 'Can delete investments' },
  { name: 'MANAGE_INVESTMENTS', description: 'Full control over investments' },

  // ========================================
  // WALLET/TRANSACTION MANAGEMENT
  // ========================================
  { name: 'READ_WALLET', description: 'Can view wallet information' },
  { name: 'READ_TRANSACTION', description: 'Can view transactions' },
  { name: 'CREATE_TRANSACTION', description: 'Can create transactions' },
  { name: 'MANAGE_WALLETS', description: 'Full control over wallets' },
  { name: 'MANAGE_TRANSACTIONS', description: 'Full control over transactions' },

  // ========================================
  // REPORTS & ANALYTICS
  // ========================================
  { name: 'VIEW_REPORTS', description: 'Can view business reports' },
  { name: 'VIEW_ANALYTICS', description: 'Can view analytics data' },
  { name: 'EXPORT_DATA', description: 'Can export data' },

  // ========================================
  // ROLE & PERMISSION MANAGEMENT
  // ========================================
  { name: 'READ_ROLE', description: 'Can view roles' },
  { name: 'CREATE_ROLE', description: 'Can create new roles' },
  { name: 'UPDATE_ROLE', description: 'Can update role details' },
  { name: 'DELETE_ROLE', description: 'Can delete roles' },
  { name: 'MANAGE_ROLES', description: 'Full control over roles' },
  { name: 'READ_PERMISSION', description: 'Can view permissions' },
  { name: 'MANAGE_PERMISSIONS', description: 'Full control over permissions' },

  // ========================================
  // SETTINGS MANAGEMENT
  // ========================================
  { name: 'READ_SETTINGS', description: 'Can view settings' },
  { name: 'UPDATE_SETTINGS', description: 'Can update settings' },
  { name: 'MANAGE_SETTINGS', description: 'Full control over settings' },

  // ========================================
  // DOCUMENT MANAGEMENT
  // ========================================
  { name: 'CREATE_DOCUMENT', description: 'Can create documents' },
  { name: 'READ_DOCUMENT', description: 'Can view documents' },
  { name: 'UPDATE_DOCUMENT', description: 'Can update documents' },
  { name: 'DELETE_DOCUMENT', description: 'Can delete documents' },
  { name: 'MANAGE_DOCUMENTS', description: 'Full control over documents' },

  // ========================================
  // NOTIFICATION MANAGEMENT
  // ========================================
  { name: 'SEND_NOTIFICATION', description: 'Can send notifications' },
  { name: 'READ_NOTIFICATION', description: 'Can view notifications' },
  { name: 'MANAGE_NOTIFICATIONS', description: 'Full control over notifications' },

  // ========================================
  // ADMINISTRATIVE AUTHORITIES
  // ========================================
  { name: 'ADMIN', description: 'Administrator authority with broad access' },
  { name: 'SUPER_ADMIN', description: 'Super administrator with full system access' },
];
