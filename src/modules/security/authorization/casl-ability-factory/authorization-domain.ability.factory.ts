import { Injectable } from '@nestjs/common';
import { UserActions } from '@common/enumerations/user_actions.enum';
import { User } from '@user-domain/user/entities/user.entity';
import { UserRole } from '@common/enumerations/user_role.enum';
import { Role } from '../role/entities/role.entity';
import { Permission } from '../permission/entities/permission.entity';
import { BaseDomainAbilityFactory } from './base-domain-ability.factory';
import { DomainAbility } from './domain-ability.interface';
import { LoggerService } from '@common/logger/logger.service';
import { I18nService } from 'nestjs-i18n';

/**
 * Domain-specific ability factory for authorization-related entities.
 *
 * This factory handles permissions for the authorization domain, which includes
 * User, Role, and Permission entities. It implements business rules specific
 * to user management, role assignment, and permission control.
 *
 * Key Features:
 * - Different permission sets for SUPER_ADMIN, BUSINESS, ADMIN, REALTOR, and CLIENT
 * - Field-level restrictions for sensitive data
 * - Role-based access control
 * - Permission inheritance and delegation
 *
 * Business Rules:
 * - SUPER_ADMIN has full system access
 * - BUSINESS/ADMIN have tenant-level administrative permissions
 * - REALTOR has sales and commission access
 * - CLIENT has limited access to own data
 *
 * @example
 * ```typescript
 * const factory = new AuthorizationDomainAbilityFactory(logger, i18n);
 * const ability = factory.createForUser(adminUser);
 * const canManageRoles = ability.build().can('manage', 'Role');
 * ```
 */
@Injectable()
export class AuthorizationDomainAbilityFactory extends BaseDomainAbilityFactory {
  /**
   * Creates a new AuthorizationDomainAbilityFactory instance.
   *
   * @param logger - Logger service for debugging and monitoring
   * @param i18n - Internationalization service for error messages
   */
  constructor(logger: LoggerService, i18n: I18nService) {
    super(logger, i18n);
  }

  /**
   * Returns the domain name for authorization.
   *
   * @returns string - The authorization domain name
   */
  getDomainName(): string {
    return 'authorization';
  }

  /**
   * Returns the subject classes for the authorization domain.
   *
   * These are the entity classes that belong to the authorization domain:
   * - User: User management
   * - Role: Role-based access control
   * - Permission: Permission management
   *
   * @returns any[] - Array of authorization domain subject classes
   */
  getSubjects(): any[] {
    return [User, Role, Permission];
  }

  /**
   * Returns the subject types for the authorization domain.
   *
   * These should match the subjects returned by getSubjects() and are used
   * for CASL's subject type detection.
   *
   * @returns any[] - Array of authorization domain subject types
   */
  getSubjectTypes(): any[] {
    return [User, Role, Permission];
  }

  /**
   * Applies authorization domain-specific permission rules.
   *
   * This method implements the business logic for authorization permissions:
   *
   * SUPER_ADMIN Rules:
   * - Full access to all resources (manage all)
   *
   * BUSINESS/ADMIN Rules:
   * - Can manage users within their tenant
   * - Can manage roles and permissions
   * - Cannot delete critical system entities
   *
   * REALTOR Rules:
   * - Can read users (limited)
   * - Cannot manage roles or permissions
   *
   * CLIENT Rules:
   * - Can read and update their own user profile
   * - Cannot manage roles or permissions
   *
   * @param user - The user to apply rules for
   * @param ability - The domain ability to configure with rules
   */
  protected applyDomainRules(user: User, ability: DomainAbility): void {
    this.logger.log(`Applying authorization domain rules for user ${user.id} (${user.role})`);

    // SUPER_ADMIN has full access to everything
    if (this.isSuperAdmin(user)) {
      ability.can(UserActions.MANAGE, 'all');
      this.logger.log(`SUPER_ADMIN granted full access`);
      return;
    }

    // Apply role-based rules
    this.applyRoleBasedRules(user, ability);

    // Apply common restrictions
    this.applyCommonRestrictions(user, ability);
  }

  /**
   * Applies role-based rules for authorization domain.
   *
   * @param user - The user with role
   * @param ability - The domain ability to configure
   */
  private applyRoleBasedRules(user: User, ability: DomainAbility): void {
    switch (user.role) {
      case UserRole.BUSINESS:
      case UserRole.ADMIN:
        // BUSINESS and ADMIN can manage users, roles, and permissions within their tenant
        ability.can(UserActions.CREATE, 'User');
        ability.can(UserActions.READ, 'User');
        ability.can(UserActions.UPDATE, 'User');
        ability.can(UserActions.DELETE, 'User');
        ability.can(UserActions.READ, 'Role');
        ability.can(UserActions.READ, 'Permission');

        // BUSINESS can also manage roles
        if (user.role === UserRole.BUSINESS) {
          ability.can(UserActions.CREATE, 'Role');
          ability.can(UserActions.UPDATE, 'Role');
          ability.can(UserActions.DELETE, 'Role');
        }
        break;

      case UserRole.REALTOR:
        // REALTOR can only read user information
        ability.can(UserActions.READ, 'User');
        break;

      case UserRole.CLIENT:
        // CLIENT can only read and update their own user profile
        ability.can(UserActions.READ, 'User', undefined, { id: user.id });
        ability.can(UserActions.UPDATE, 'User', undefined, { id: user.id });
        break;

      default:
        // No default permissions
        this.logger.warn(`Unknown role: ${user.role}`);
        break;
    }

    this.logger.log(`Applied role-based rules for user ${user.id} with role ${user.role}`);
  }

  /**
   * Applies common restrictions that apply to all non-SUPER_ADMIN users.
   *
   * These are restrictions that ensure system security and data integrity:
   * - Prevent deletion of critical system entities
   * - Prevent modification of system-critical fields
   *
   * @param user - The user
   * @param ability - The domain ability to configure
   */
  private applyCommonRestrictions(user: User, ability: DomainAbility): void {
    // Prevent modification of system-critical fields
    ability.cannot(UserActions.UPDATE, 'User', 'id');
    ability.cannot(UserActions.UPDATE, 'Role', 'id');
    ability.cannot(UserActions.UPDATE, 'Permission', 'id');

    // Non-admin users cannot delete permissions
    if (!this.isAdmin(user)) {
      ability.cannot(UserActions.DELETE, 'Permission');
    }

    this.logger.log(`Applied common restrictions for user ${user.id}`);
  }

  /**
   * Gets field-level restrictions for authorization domain entities.
   *
   * Provides fine-grained control over which fields users can access
   * based on their role.
   *
   * @param user - The user
   * @param subject - The subject/entity name
   * @returns FieldRestrictions - Object mapping field names to boolean restrictions
   */
  protected getFieldRestrictions(user: User, subject: string): any {
    if (subject === 'User') {
      if (user.role === UserRole.CLIENT || user.role === UserRole.REALTOR) {
        return {
          id: false,           // Cannot access ID
          role: false,         // Cannot access role
          tenantId: false,     // Cannot access tenant ID
          email: true,         // Can access email
          firstName: true,     // Can access first name
          lastName: true,      // Can access last name
          phoneNumber: true,   // Can access phone number
        };
      }
    }

    return {};
  }

  /**
   * Gets conditions for authorization domain entities.
   *
   * Provides conditions that restrict access based on user ownership
   * and business rules.
   *
   * @param user - The user
   * @param subject - The subject/entity name
   * @returns AbilityConditions - Object containing conditions for permission checks
   */
  protected getConditions(user: User, subject: string): any {
    if (subject === 'User' && (user.role === UserRole.CLIENT || user.role === UserRole.REALTOR)) {
      return {
        id: user.id, // Can only access own user profile
      };
    }

    return {};
  }
}
