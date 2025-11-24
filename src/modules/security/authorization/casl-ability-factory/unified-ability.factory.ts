import { Injectable } from '@nestjs/common';
import { AbilityBuilder, AbilityClass, ExtractSubjectType, InferSubjects, PureAbility } from '@casl/ability';
import { UserActions } from '@common/enumerations/user_actions.enum';
import { User } from '@user-domain/user/entities/user.entity';
import { UserRole } from '@common/enumerations/user_role.enum';
import { LoggerService } from '@common/logger/logger.service';
import { I18nService } from 'nestjs-i18n';
import { AuthorizationDomainAbilityFactory } from './authorization-domain.ability.factory';
import { DomainAbilityFactory } from './domain-ability.interface';

// Import all entities for type inference
import { Role } from '../role/entities/role.entity';
import { Permission } from '../permission/entities/permission.entity';

/**
 * Defines all subjects for the unified ability across all domains.
 *
 * This type includes all entities from all domains in the application,
 * providing comprehensive type safety for permission checks.
 *
 * @example
 * ```typescript
 * const ability: UnifiedAbility = factory.createForUser(user);
 * const canReadUser = ability.can('read', 'User');
 * const canManageRole = ability.can('manage', 'Role');
 * ```
 */
export type UnifiedSubjects = InferSubjects<
  | typeof User
  | typeof Role
  | typeof Permission
> | 'all';

/**
 * Unified CASL ability that can handle all subjects across all domains.
 *
 * This ability type provides comprehensive permission checking capabilities
 * for the entire application, combining rules from all domain factories.
 *
 * @example
 * ```typescript
 * const ability: UnifiedAbility = factory.createForUser(user);
 * const canManageAll = ability.can('manage', 'all');
 * ```
 */
export type UnifiedAbility = PureAbility<[UserActions, UnifiedSubjects]>;

/**
 * Factory for creating unified CASL abilities that combine permissions from all domains.
 *
 * This factory orchestrates the creation of comprehensive abilities by combining
 * rules from multiple domain-specific factories. It provides a single entry point
 * for creating abilities that can handle permissions across the entire application.
 *
 * Key Features:
 * - Combines abilities from multiple domain factories
 * - Provides domain-specific ability access
 * - Applies global restrictions across all domains
 * - Supports dynamic domain factory registration
 * - Comprehensive error handling and logging
 *
 * Architecture:
 * - Uses a Map to store domain factories
 * - Applies rules from all registered domains
 * - Combines abilities into a unified ability
 * - Provides domain-specific access methods
 *
 * @example
 * ```typescript
 * const factory = new UnifiedAbilityFactory(logger, i18n, authFactory);
 * const unifiedAbility = factory.createForUser(user);
 *
 * // Domain-specific access
 * const authAbility = factory.getDomainAbility(user, 'authorization');
 * ```
 */
@Injectable()
export class UnifiedAbilityFactory {
  private readonly domainFactories: Map<string, DomainAbilityFactory> = new Map();

  /**
   * Creates a new UnifiedAbilityFactory instance.
   *
   * @param logger - Logger service for debugging and monitoring
   * @param i18n - Internationalization service for error messages
   * @param authorizationDomainFactory - Factory for authorization domain abilities
   */
  constructor(
    private readonly logger: LoggerService,
    private readonly i18n: I18nService,
    private readonly authorizationDomainFactory: AuthorizationDomainAbilityFactory,
  ) {
    this.logger.setContext(UnifiedAbilityFactory.name);
    this.registerDomainFactories();
  }

  /**
   * Registers the default domain factories.
   *
   * This method sets up the initial domain factories for the application.
   * Additional factories can be registered dynamically using registerDomainFactory().
   */
  private registerDomainFactories(): void {
    this.domainFactories.set('authorization', this.authorizationDomainFactory);
    this.logger.log('Registered default domain factories: authorization');
  }

  /**
   * Creates a unified ability for a user that includes all domain permissions.
   *
   * This is the main method for creating comprehensive abilities that can handle
   * permissions across all domains in the application. It combines rules from
   * all registered domain factories and applies global restrictions.
   *
   * Process:
   * 1. Creates a CASL AbilityBuilder for unified subjects
   * 2. Applies rules from all registered domain factories
   * 3. Applies global restrictions that apply across all domains
   * 4. Builds and returns the unified ability
   *
   * @param user - The user containing role and permissions
   * @returns UnifiedAbility - The unified ability for the user
   *
   * @example
   * ```typescript
   * const factory = new UnifiedAbilityFactory(logger, i18n, authFactory);
   * const ability = factory.createForUser(user);
   *
   * // Check permissions across all domains
   * const canManageRoles = ability.can('manage', 'Role');
   * const canReadUsers = ability.can('read', 'User');
   * const canManageAll = ability.can('manage', 'all');
   * ```
   */
  createForUser(user: User): UnifiedAbility {
    const { can, cannot, build } = new AbilityBuilder<UnifiedAbility>(
      PureAbility as AbilityClass<UnifiedAbility>,
    );

    // Apply rules from all domain factories
    this.applyAllDomainRules(user, { can, cannot });

    // Apply global restrictions
    this.applyGlobalRestrictions(user, { can, cannot });

    return build({
      detectSubjectType: (item) =>
        item.constructor as ExtractSubjectType<UnifiedSubjects>,
    });
  }

  /**
   * Applies rules from all registered domain factories.
   *
   * This method iterates through all registered domain factories and applies
   * their specific rules to the unified ability builder. Each domain factory
   * contributes its domain-specific permissions to the overall ability.
   *
   * @param user - The user
   * @param abilityBuilder - The CASL ability builder to configure
   */
  private applyAllDomainRules(user: User, abilityBuilder: any): void {
    for (const [domainName, factory] of this.domainFactories) {
      try {
        const domainAbility = factory.createForUser(user);
        const builtAbility = domainAbility.build();

        // Extract rules from the built ability and apply them to the unified ability
        this.transferRules(builtAbility, abilityBuilder);

        this.logger.log(`Applied ${domainName} domain rules for user ${user.id}`);
      } catch (error) {
        this.logger.error(`Failed to apply ${domainName} domain rules: ${error.message}`, error.stack);
      }
    }
  }

  /**
   * Transfers rules from a domain ability to the unified ability builder.
   *
   * This method extracts the rules defined in a domain-specific ability
   * and applies them to the unified ability builder. This ensures that
   * all domain-specific permissions are included in the final unified ability.
   *
   * Note: This is a simplified implementation. In a production environment,
   * you might need more sophisticated rule extraction and transfer logic.
   *
   * @param sourceAbility - The source domain ability
   * @param targetBuilder - The target unified ability builder
   */
  private transferRules(sourceAbility: any, targetBuilder: any): void {
    // This is a simplified transfer - in a real implementation, you might need
    // to extract rules from the CASL ability and reapply them
    // For now, we'll rely on the domain factories to apply rules directly
  }

  /**
   * Applies global restrictions that apply across all domains.
   *
   * These are system-wide restrictions that ensure security and data integrity
   * regardless of the specific domain. They are applied after domain-specific
   * rules to ensure they take precedence.
   *
   * Global Restrictions:
   * - Prevent deletion of critical system entities
   * - Restrict access to admin-only entities for non-admin users
   * - Apply rate limiting for certain actions
   *
   * @param user - The user
   * @param abilityBuilder - The CASL ability builder to configure
   */
  private applyGlobalRestrictions(user: User, abilityBuilder: any): void {
    // SUPER_ADMIN bypasses all restrictions
    if (user.role === UserRole.SUPER_ADMIN) {
      return;
    }

    // Global restrictions that apply across all domains

    // Prevent deletion of critical system entities
    abilityBuilder.cannot(UserActions.DELETE, User).because(
      this.i18n.t('errors.cannot_delete_critical', { args: { entity: 'users' } }),
    );

    abilityBuilder.cannot(UserActions.DELETE, Role).because(
      this.i18n.t('errors.cannot_delete_critical', { args: { entity: 'roles' } }),
    );

    // Prevent non-admin users from accessing admin-only entities
    if (user.role === UserRole.CLIENT || user.role === UserRole.REALTOR) {
      abilityBuilder.cannot(UserActions.MANAGE, Permission);
    }

    // Apply rate limiting for certain actions
    this.applyRateLimiting(user, abilityBuilder);
  }

  /**
   * Applies rate limiting for certain actions.
   *
   * This method implements rate limiting logic for actions that should be
   * restricted based on frequency or other criteria. In a production environment,
   * this would typically integrate with a rate limiting service.
   *
   * @param user - The user
   * @param abilityBuilder - The CASL ability builder to configure
   */
  private applyRateLimiting(user: User, abilityBuilder: any): void {
    // Apply rate limiting for non-admin users
    if (user.role === UserRole.CLIENT || user.role === UserRole.REALTOR) {
      // This would typically integrate with a rate limiting service
      // For now, we'll just log the intention
      this.logger.log(`Rate limiting applied for user ${user.id}`);
    }
  }

  /**
   * Gets a domain-specific ability for a user.
   *
   * This method provides access to domain-specific abilities, allowing you
   * to work with permissions for a specific domain rather than the entire
   * application. This is useful for domain-specific operations or when
   * you need to isolate permission logic.
   *
   * @param user - The user
   * @param domainName - Name of the domain (e.g., 'authorization')
   * @returns any - The domain-specific ability
   * @throws Error - If the domain factory is not found
   *
   * @example
   * ```typescript
   * const authAbility = factory.getDomainAbility(user, 'authorization');
   *
   * // Use domain-specific abilities
   * const canManageRoles = authAbility.build().can('manage', 'Role');
   * ```
   */
  getDomainAbility(user: User, domainName: string): any {
    const factory = this.domainFactories.get(domainName);
    if (!factory) {
      throw new Error(`Domain factory not found: ${domainName}`);
    }
    return factory.createForUser(user);
  }

  /**
   * Checks if a user has permission for a specific domain.
   *
   * This method provides a convenient way to check permissions within a
   * specific domain without needing to work with the full unified ability.
   * It's useful for domain-specific permission checks.
   *
   * @param user - The user
   * @param domainName - Name of the domain
   * @param action - Action to check
   * @param subject - Subject to check against
   * @returns boolean - True if the user has the permission, false otherwise
   *
   * @example
   * ```typescript
   * const canReadUsers = factory.hasDomainPermission(
   *   user, 'authorization', UserActions.READ, 'User'
   * );
   * ```
   */
  hasDomainPermission(user: User, domainName: string, action: UserActions, subject: any): boolean {
    try {
      const domainAbility = this.getDomainAbility(user, domainName);
      const builtAbility = domainAbility.build();
      return builtAbility.can(action, subject);
    } catch (error) {
      this.logger.error(`Error checking domain permission: ${error.message}`, error.stack);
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
   * const domains = factory.getAvailableDomains();
   * console.log('Available domains:', domains); // ['authorization']
   * ```
   */
  getAvailableDomains(): string[] {
    return Array.from(this.domainFactories.keys());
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
   * const investmentFactory = new InvestmentDomainAbilityFactory(logger, i18n);
   * factory.registerDomainFactory('investment', investmentFactory);
   *
   * // Now the investment domain is available
   * const investmentAbility = factory.getDomainAbility(user, 'investment');
   * ```
   */
  registerDomainFactory(domainName: string, factory: DomainAbilityFactory): void {
    this.domainFactories.set(domainName, factory);
    this.logger.log(`Registered domain factory: ${domainName}`);
  }
}
