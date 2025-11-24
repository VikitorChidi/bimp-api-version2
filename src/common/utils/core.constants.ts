/**
 * Core Constants for BIMP (Business Investment Management Platform)
 *
 * This class contains application-wide constants for the BIMP platform.
 */
export class CoreConstants {
  // ========================================
  // USER ROLES (Reference values - actual enum in user_role.enum.ts)
  // ========================================
  static SUPER_ADMIN_ROLE = 'SUPER_ADMIN';
  static BUSINESS_ROLE = 'BUSINESS';
  static ADMIN_ROLE = 'ADMIN';
  static CLIENT_ROLE = 'CLIENT';
  static REALTOR_ROLE = 'REALTOR';

  // ========================================
  // SYSTEM CONSTANTS
  // ========================================
  static SYSTEM_USER = 'SYSTEM';
  static ROOT_TENANT_ID = 0;

  // ========================================
  // STORAGE FOLDERS (Cloudinary)
  // ========================================
  static AGENCY_LOGO_FOLDER = 'agency-logos';
}
