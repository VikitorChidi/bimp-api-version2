import { SetMetadata } from '@nestjs/common';

/**
 * Metadata key for storing required authorities.
 */
export const AUTHORITIES_KEY = 'authorities';

/**
 * Metadata key for storing ANY authorities requirement.
 */
export const AUTHORITIES_ANY_KEY = 'authorities_any';

/**
 * Decorator to specify required authorities for a route.
 *
 * This decorator uses CASL-based authority checking.
 * Authorities are derived from the user's role permissions (Permission.name).
 *
 * The guard will check if the user has ALL specified authorities.
 *
 * @param authorities - Array of authority strings required to access the route
 * @returns MethodDecorator
 *
 * @example
 * ```typescript
 * // Require single authority
 * @RequireAuthorities('CREATE_TENANT')
 * async createProduct() {
 *   // Only users with CREATE_TENANT authority can access
 * }
 *
 * // Require multiple authorities (user must have ALL)
 * @RequireAuthorities('READ_INVOICE, 'UPDATE_INVOICE')
 * async updateOrder() {
 *   // User must have both READ_INVOICE and UPDATE_INVOICE
 * }
 * ```
 */
export const RequireAuthorities = (...authorities: string[]) =>
  SetMetadata(AUTHORITIES_KEY, authorities);

/**
 * Decorator to specify that at least ONE of the authorities is required.
 *
 * Unlike RequireAuthorities which requires ALL authorities,
 * this decorator allows access if the user has ANY of the specified authorities.
 *
 * @param authorities - Array of authority strings (user needs at least one)
 * @returns MethodDecorator
 *
 * @example
 * ```typescript
 * @RequireAnyAuthority('GLOBAL', 'MANAGER')
 * async accessAdminPanel() {
 *   // User needs to have at least one of: GLOBAL, or MANAGER
 * }
 * ```
 */
export const RequireAnyAuthority = (...authorities: string[]) =>
  SetMetadata(AUTHORITIES_ANY_KEY, authorities);
