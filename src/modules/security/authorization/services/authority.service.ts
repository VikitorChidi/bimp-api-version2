import { Injectable } from '@nestjs/common';
import { PureAbility, AbilityBuilder } from '@casl/ability';
import { User } from '@user-domain/user/entities/user.entity';
import { UserRole } from '@common/enumerations/user_role.enum';

/**
 * Authority Service for BIMP Platform
 *
 * Provides utility methods for checking user authorities using CASL.
 * This service can be injected into other services for programmatic
 * authority checking in the service layer.
 *
 * In BIMP, authorities are based on the user's role (UserRole enum).
 * SUPER_ADMIN has full access to all resources.
 *
 * @example
 * ```typescript
 * @Injectable()
 * export class ProductService {
 *   constructor(private readonly authorityService: AuthorityService) {}
 *
 *   async updateProduct(user: User, productId: number, updates: any) {
 *     if (!this.authorityService.hasAuthority(user, 'UPDATE_PRODUCT')) {
 *       throw new ForbiddenException();
 *     }
 *     // ... update logic
 *   }
 * }
 * ```
 */
@Injectable()
export class AuthorityService {
  /**
   * Creates a CASL ability instance for the given user.
   *
   * The ability is built from the user's role.
   * SUPER_ADMIN users automatically get access to everything.
   *
   * @param user - The user with role
   * @returns PureAbility instance for the user
   *
   * @example
   * ```typescript
   * const ability = this.createAbilityForUser(user);
   * if (ability.can('manage', 'CREATE_PRODUCT')) {
   *   // User has CREATE_PRODUCT authority
   * }
   * ```
   */
  createAbilityForUser(user: User): PureAbility<[string, string]> {
    const { can, build } = new AbilityBuilder<PureAbility<[string, string]>>(PureAbility);

    // SUPER_ADMIN has full access to ALL resources
    if (user.role === UserRole.SUPER_ADMIN) {
      can('manage', 'all');
      return build();
    }

    // User's role is an authority
    if (user.role) {
      can('manage', user.role);
    }

    return build();
  }

  /**
   * Checks if the user has a specific authority.
   *
   * @param user - The user
   * @param authority - The authority to check (e.g., 'CREATE_PRODUCT')
   * @returns True if user has the authority, false otherwise
   *
   * @example
   * ```typescript
   * if (this.authorityService.hasAuthority(user, 'DELETE_SALE')) {
   *   // User can delete sales
   * }
   * ```
   */
  hasAuthority(user: User, authority: string): boolean {
    const ability = this.createAbilityForUser(user);
    return ability.can('manage', authority);
  }

  /**
   * Checks if the user has ALL of the specified authorities.
   *
   * @param user - The user
   * @param authorities - Array of authorities to check
   * @returns True if user has all authorities, false otherwise
   *
   * @example
   * ```typescript
   * if (this.authorityService.hasAllAuthorities(user, ['READ_SALE', 'UPDATE_SALE'])) {
   *   // User can both read and update sales
   * }
   * ```
   */
  hasAllAuthorities(user: User, authorities: string[]): boolean {
    const ability = this.createAbilityForUser(user);
    return authorities.every((auth) => ability.can('manage', auth));
  }

  /**
   * Checks if the user has ANY of the specified authorities.
   *
   * @param user - The user
   * @param authorities - Array of authorities to check
   * @returns True if user has at least one authority, false otherwise
   *
   * @example
   * ```typescript
   * if (this.authorityService.hasAnyAuthority(user, ['ADMIN', 'BUSINESS', 'SUPER_ADMIN'])) {
   *   // User is admin, business owner, or super admin
   * }
   * ```
   */
  hasAnyAuthority(user: User, authorities: string[]): boolean {
    const ability = this.createAbilityForUser(user);
    return authorities.some((auth) => ability.can('manage', auth));
  }

  /**
   * Gets the user's role as an authority.
   *
   * @param user - The user
   * @returns The user's role or null
   *
   * @example
   * ```typescript
   * const role = this.authorityService.getUserRole(user);
   * // 'ADMIN', 'CLIENT', 'REALTOR', etc.
   * ```
   */
  getUserRole(user: User): UserRole | null {
    return user.role || null;
  }

  /**
   * Checks if the user is an admin (ADMIN, BUSINESS, or SUPER_ADMIN).
   *
   * @param user - The user
   * @returns True if user is admin-level, false otherwise
   *
   * @example
   * ```typescript
   * if (this.authorityService.isAdmin(user)) {
   *   // User is an admin
   * }
   * ```
   */
  isAdmin(user: User): boolean {
    return [UserRole.ADMIN, UserRole.BUSINESS, UserRole.SUPER_ADMIN].includes(user.role);
  }

  /**
   * Checks if the user is a super admin.
   *
   * @param user - The user
   * @returns True if user is super admin, false otherwise
   *
   * @example
   * ```typescript
   * if (this.authorityService.isSuperAdmin(user)) {
   *   // User is a super admin
   * }
   * ```
   */
  isSuperAdmin(user: User): boolean {
    return user.role === UserRole.SUPER_ADMIN;
  }

  /**
   * Checks if the user has a specific role.
   *
   * @param user - The user
   * @param role - The role to check
   * @returns True if user has the role, false otherwise
   *
   * @example
   * ```typescript
   * if (this.authorityService.hasRole(user, UserRole.REALTOR)) {
   *   // User is a realtor
   * }
   * ```
   */
  hasRole(user: User, role: UserRole): boolean {
    return user.role === role;
  }

  /**
   * Checks if the user has any of the specified roles.
   *
   * @param user - The user
   * @param roles - Array of roles to check
   * @returns True if user has any of the roles, false otherwise
   *
   * @example
   * ```typescript
   * if (this.authorityService.hasAnyRole(user, [UserRole.ADMIN, UserRole.BUSINESS])) {
   *   // User is either admin or business owner
   * }
   * ```
   */
  hasAnyRole(user: User, roles: UserRole[]): boolean {
    return roles.includes(user.role);
  }

  /**
   * Checks if the user is a realtor.
   *
   * @param user - The user
   * @returns True if user is a realtor, false otherwise
   */
  isRealtor(user: User): boolean {
    return user.role === UserRole.REALTOR;
  }

  /**
   * Checks if the user is a client.
   *
   * @param user - The user
   * @returns True if user is a client, false otherwise
   */
  isClient(user: User): boolean {
    return user.role === UserRole.CLIENT;
  }

  /**
   * Checks if the user is a business owner.
   *
   * @param user - The user
   * @returns True if user is a business owner, false otherwise
   */
  isBusiness(user: User): boolean {
    return user.role === UserRole.BUSINESS;
  }
}
