import { Injectable } from '@nestjs/common';
import { AbilityBuilder, AbilityClass, ExtractSubjectType, InferSubjects, PureAbility } from '@casl/ability';
import { UserActions } from '@common/enumerations/user_actions.enum';
import { User } from '@user-domain/user/entities/user.entity';
import { UserRole } from '@common/enumerations/user_role.enum';
import { Role } from '../role/entities/role.entity';
import { LoggerService } from '@common/logger/logger.service';
import { I18nService } from 'nestjs-i18n';
import { UnifiedAbility, UnifiedAbilityFactory } from './unified-ability.factory';

// Type definitions for BIMP
export type Subjects = InferSubjects<typeof User | typeof Role> | 'all';
export type AppAbility = PureAbility<[UserActions, Subjects]>;

/**
 * Main CASL ability factory service for BIMP Platform.
 *
 * This service acts as a facade for the enhanced CASL ability system, providing
 * a unified interface for creating abilities across the application.
 * It serves as the primary entry point for creating abilities in the application.
 *
 * Key Features:
 * - Unified ability creation across all domains
 * - Domain-specific ability access
 * - Comprehensive permission checking
 * - Domain registration and management
 *
 * Architecture:
 * - Delegates to UnifiedAbilityFactory for ability creation
 * - Provides domain-specific access methods
 * - Handles error logging and internationalization
 *
 * @example
 * ```typescript
 * // Create unified ability (recommended)
 * const ability = caslFactory.createForUser(user);
 * const canManageProducts = ability.can('manage', 'Product');
 *
 * // Domain-specific access
 * const authAbility = caslFactory.getDomainAbility(user, 'authorization');
 * ```
 */
@Injectable()
export class CaslAbilityFactoryService {
  /**
   * Creates a new CaslAbilityFactoryService instance.
   *
   * @param logger - Logger service for debugging and monitoring
   * @param i18n - Internationalization service for error messages
   * @param unifiedAbilityFactory - Factory for creating unified abilities
   */
  constructor(
    private readonly logger: LoggerService,
    private readonly i18n: I18nService,
    private readonly unifiedAbilityFactory: UnifiedAbilityFactory,
  ) {
    this.logger.setContext(CaslAbilityFactoryService.name);
  }

  /**
   * Creates a unified ability for a user that includes all domain permissions.
   *
   * This is the recommended method for creating abilities in implementations.
   * It provides comprehensive permission checking across all domains in the application.
   *
   * The unified ability includes:
   * - Authorization domain permissions (User, Role, Permission)
   * - Global restrictions and security rules
   * - Domain-specific business logic
   *
   * @param user - The user containing role and permissions
   * @returns UnifiedAbility - The unified ability for the user
   *
   * @example
   * ```typescript
   * const ability = caslFactory.createForUser(user);
   *
   * // Check permissions across all domains
   * const canManageProducts = ability.can('manage', 'Product');
   * const canReadUsers = ability.can('read', 'User');
   * const canManageAll = ability.can('manage', 'all');
   * ```
   */
  createForUser(user: User): UnifiedAbility {
    try {
      const ability = this.unifiedAbilityFactory.createForUser(user);
      this.logger.log(`Created unified ability for user ${user.id} (${user.role})`);
      return ability;
    } catch (error) {
      this.logger.error(`Failed to create unified ability for user ${user.id}: ${error.message}`, error.stack);
      throw error;
    }
  }

  /**
   * Creates a basic ability for simple authorization checks.
   *
   * This method creates a simpler ability focused on authorization domain.
   * Use this for basic role-based permission checks.
   *
   * @param user - The user containing role
   * @returns AppAbility - The ability for the user
   *
   * @example
   * ```typescript
   * const ability = caslFactory.createBasicForUser(user);
   * const canReadUsers = ability.can('read', 'User');
   * ```
   */
  createBasicForUser(user: User): AppAbility {
    const { can, cannot, build } = new AbilityBuilder<AppAbility>(
      PureAbility as AbilityClass<AppAbility>,
    );

    // Apply authorization rules based on role
    this.applyAuthorizationRules(user, { can, cannot });

    return build({
      detectSubjectType: (item) =>
        item.constructor as ExtractSubjectType<Subjects>,
    });
  }

  /**
   * Gets a domain-specific ability for a user.
   *
   * This method provides access to domain-specific abilities, allowing you
   * to work with permissions for a specific domain rather than the entire
   * application. This is useful for domain-specific operations or when
   * you need to isolate permission logic.
   *
   * Available domains:
   * - 'authorization': User, Role, Permission management
   *
   * @param user - The user
   * @param domainName - Name of the domain (e.g., 'authorization')
   * @returns any - The domain-specific ability
   * @throws Error - If the domain factory is not found
   *
   * @example
   * ```typescript
   * // Get authorization domain ability
   * const authAbility = caslFactory.getDomainAbility(user, 'authorization');
   * const canManageRoles = authAbility.build().can('manage', 'Role');
   * ```
   */
  getDomainAbility(user: User, domainName: string): any {
    try {
      const ability = this.unifiedAbilityFactory.getDomainAbility(user, domainName);
      this.logger.log(`Retrieved ${domainName} domain ability for user ${user.id}`);
      return ability;
    } catch (error) {
      this.logger.error(`Failed to get ${domainName} domain ability for user ${user.id}: ${error.message}`, error.stack);
      throw error;
    }
  }

  /**
   * Checks if a user has permission for a specific domain.
   *
   * This method provides a convenient way to check permissions within a
   * specific domain without needing to work with the full unified ability.
   *
   * @param user - The user
   * @param domainName - Name of the domain
   * @param action - Action to check
   * @param subject - Subject to check against
   * @returns boolean - True if the user has the permission, false otherwise
   *
   * @example
   * ```typescript
   * const canReadUsers = caslFactory.hasDomainPermission(
   *   user, 'authorization', UserActions.READ, 'User'
   * );
   * ```
   */
  hasDomainPermission(user: User, domainName: string, action: UserActions, subject: any): boolean {
    try {
      const hasPermission = this.unifiedAbilityFactory.hasDomainPermission(user, domainName, action, subject);
      this.logger.log(`Checked ${domainName} domain permission for user ${user.id}: ${action} ${subject} = ${hasPermission}`);
      return hasPermission;
    } catch (error) {
      this.logger.error(`Failed to check ${domainName} domain permission for user ${user.id}: ${error.message}`, error.stack);
      return false;
    }
  }

  /**
   * Gets all available domains.
   *
   * This method returns a list of all registered domain names, which is
   * useful for debugging, administration, or dynamic domain discovery.
   *
   * @returns string[] - Array of available domain names
   *
   * @example
   * ```typescript
   * const domains = caslFactory.getAvailableDomains();
   * console.log('Available domains:', domains); // ['authorization']
   * ```
   */
  getAvailableDomains(): string[] {
    try {
      const domains = this.unifiedAbilityFactory.getAvailableDomains();
      this.logger.log(`Retrieved available domains: ${domains.join(', ')}`);
      return domains;
    } catch (error) {
      this.logger.error(`Failed to get available domains: ${error.message}`, error.stack);
      return [];
    }
  }

  /**
   * Registers a new domain factory.
   *
   * This method allows dynamic registration of new domain factories,
   * enabling the system to be extended with new domains without
   * modifying the core factory code.
   *
   * @param domainName - Name of the domain
   * @param factory - Domain ability factory to register
   *
   * @example
   * ```typescript
   * // Register a new investment domain
   * const investmentFactory = new InvestmentDomainAbilityFactory(logger, i18n);
   * caslFactory.registerDomainFactory('investment', investmentFactory);
   *
   * // Now the investment domain is available
   * const investmentAbility = caslFactory.getDomainAbility(user, 'investment');
   * ```
   */
  registerDomainFactory(domainName: string, factory: any): void {
    try {
      this.unifiedAbilityFactory.registerDomainFactory(domainName, factory);
      this.logger.log(`Registered domain factory: ${domainName}`);
    } catch (error) {
      this.logger.error(`Failed to register domain factory ${domainName}: ${error.message}`, error.stack);
      throw error;
    }
  }

  /**
   * Applies authorization rules based on user role.
   *
   * This method implements role-based authorization logic for BIMP:
   * - SUPER_ADMIN: Full access to all resources
   * - BUSINESS/ADMIN: Tenant-level management
   * - REALTOR: Limited read access
   * - CLIENT: Access to own data only
   *
   * @param user - The user
   * @param abilityBuilder - The CASL ability builder to configure
   */
  private applyAuthorizationRules(user: User, abilityBuilder: any): void {
    // SUPER_ADMIN has full access
    if (user.role === UserRole.SUPER_ADMIN) {
      abilityBuilder.can(UserActions.MANAGE, 'all');
      return;
    }

    // BUSINESS and ADMIN can manage users and roles
    if (user.role === UserRole.BUSINESS || user.role === UserRole.ADMIN) {
      abilityBuilder.can(UserActions.CREATE, User);
      abilityBuilder.can(UserActions.READ, User);
      abilityBuilder.can(UserActions.UPDATE, User);
      abilityBuilder.can(UserActions.DELETE, User);
      abilityBuilder.can(UserActions.READ, Role);

      if (user.role === UserRole.BUSINESS) {
        abilityBuilder.can(UserActions.CREATE, Role);
        abilityBuilder.can(UserActions.UPDATE, Role);
        abilityBuilder.can(UserActions.DELETE, Role);
      }

      // Apply field-level restrictions
      this.applyFieldRestrictions(user, abilityBuilder);
      return;
    }

    // REALTOR can only read users
    if (user.role === UserRole.REALTOR) {
      abilityBuilder.can(UserActions.READ, User);
      abilityBuilder.cannot(UserActions.MANAGE, Role);
      return;
    }

    // CLIENT can only access own data
    if (user.role === UserRole.CLIENT) {
      abilityBuilder.can(UserActions.READ, User, { id: user.id });
      abilityBuilder.can(UserActions.UPDATE, User, { id: user.id });
      abilityBuilder.cannot(UserActions.MANAGE, Role);
      return;
    }

    // Default: no permissions
    this.logger.warn(`Unknown role: ${user.role}`);
  }

  /**
   * Applies field-level restrictions.
   *
   * Prevents modification of sensitive fields.
   *
   * @param user - The user
   * @param abilityBuilder - The CASL ability builder to configure
   */
  private applyFieldRestrictions(user: User, abilityBuilder: any): void {
    // Restrict sensitive field updates
    const sensitiveFields = ['id', 'role', 'tenantId'];

    sensitiveFields.forEach(field => {
      abilityBuilder.cannot(UserActions.UPDATE, User, field).because(
        this.i18n.t('errors.restricted_field', { args: { field } }),
      );
    });
  }
}
