import { Injectable } from '@nestjs/common';
import { AbilityBuilder, AbilityClass, ExtractSubjectType, InferSubjects, PureAbility } from '@casl/ability';
import { UserActions } from '@common/enumerations/user_actions.enum';
import { User } from '@user-domain/user/entities/user.entity';
import { UserRole } from '@common/enumerations/user_role.enum';
import { I18nService } from 'nestjs-i18n';
import { LoggerService } from '@common/logger/logger.service';
import { DomainAbility, DomainAbilityFactory, AbilityConditions, FieldRestrictions } from './domain-ability.interface';

/**
 * Abstract base class for creating domain-specific CASL ability factories.
 * 
 * This class provides a common foundation for all domain-specific ability factories,
 * including shared functionality for permission checking, field restrictions, and
 * conditions. It implements the DomainAbilityFactory interface and provides
 * a template method pattern for domain-specific rule application.
 * 
 * Key Features:
 * - Abstract methods for domain-specific configuration
 * - Built-in permission checking utilities
 * - Field restriction and condition helpers
 * - CASL AbilityBuilder integration
 * - Logging and internationalization support
 *
 * @example
 * ```typescript
 * class InvestmentDomainFactory extends BaseDomainAbilityFactory {
 *   getDomainName(): string {
 *     return 'investment';
 *   }
 *
 *   getSubjects(): any[] {
 *     return [Product, Sale, Investment];
 *   }
 *
 *   protected applyDomainRules(user: User, ability: DomainAbility): void {
 *     // Define investment-specific rules
 *     if (user.role === UserRole.ADMIN || user.role === UserRole.BUSINESS) {
 *       ability.can(UserActions.MANAGE, 'Product');
 *     }
 *   }
 * }
 * ```
 */
export abstract class BaseDomainAbilityFactory implements DomainAbilityFactory {
  protected readonly logger: LoggerService;
  protected readonly i18n: I18nService;

  /**
   * Creates a new BaseDomainAbilityFactory instance.
   * 
   * @param logger - Logger service for debugging and monitoring
   * @param i18n - Internationalization service for error messages
   */
  constructor(logger: LoggerService, i18n: I18nService) {
    this.logger = logger;
    this.i18n = i18n;
    this.logger.setContext(this.constructor.name);
  }

  /**
   * Returns the name of the domain this factory handles.
   * 
   * This should be a unique identifier for the domain (e.g., 'ecommerce', 'authorization').
   * Used for registration and lookup in the unified ability factory.
   * 
   * @returns string - The domain name
   * 
   * @example
   * ```typescript
   * class EcommerceDomainFactory extends BaseDomainAbilityFactory {
   *   getDomainName(): string {
   *     return 'ecommerce';
   *   }
   * }
   * ```
   */
  abstract getDomainName(): string;

  /**
   * Returns the subject classes/entities that this domain handles.
   * 
   * These are used for type inference and subject type detection in CASL.
   * Should return an array of entity classes that belong to this domain.
   * 
   * @returns any[] - Array of subject classes
   * 
   * @example
   * ```typescript
   * getSubjects(): any[] {
   *   return [Product, Order, Cart, CartItem, Review];
   * }
   * ```
   */
  abstract getSubjects(): any[];

  /**
   * Returns the subject types for this domain.
   * 
   * These are used for CASL's subject type detection and should match
   * the subjects returned by getSubjects().
   * 
   * @returns any[] - Array of subject types
   * 
   * @example
   * ```typescript
   * getSubjectTypes(): any[] {
   *   return [Product, Order, Cart, CartItem, Review];
   * }
   * ```
   */
  abstract getSubjectTypes(): any[];

  /**
   * Creates a domain-specific ability for a given user.
   *
   * This method implements the template method pattern:
   * 1. Gets domain subjects and types
   * 2. Creates a CASL AbilityBuilder
   * 3. Wraps it in a DomainAbility interface
   * 4. Applies domain-specific rules via applyDomainRules()
   * 5. Returns the configured ability
   *
   * @param user - The user containing role and permissions
   * @returns DomainAbility - The domain-specific ability for the user
   *
   * @example
   * ```typescript
   * const factory = new InvestmentDomainFactory(logger, i18n);
   * const ability = factory.createForUser(user);
   * const canCreateProduct = ability.build().can('create', 'Product');
   * ```
   */
  createForUser(user: User): DomainAbility {
    const subjects = this.getSubjects();
    const subjectTypes = this.getSubjectTypes();
    
    type DomainSubjects = InferSubjects<typeof subjects[number]> | 'all';
    type DomainAbilityType = PureAbility<[UserActions, DomainSubjects]>;

    const builder = new AbilityBuilder<DomainAbilityType>(
      PureAbility as AbilityClass<DomainAbilityType>,
    );

    // Create a wrapper that provides the domain-specific ability
    const domainAbility: DomainAbility = {
      can: (action: UserActions, subject: any, field?: string, conditions?: AbilityConditions): boolean => {
        if (field) {
          builder.can(action, subject, field, conditions);
        } else {
          builder.can(action, subject, conditions);
        }
        return true; // CASL builder methods return void, so we return true to indicate success
      },
      cannot: (action: UserActions, subject: any, field?: string, conditions?: AbilityConditions): boolean => {
        if (field) {
          builder.cannot(action, subject, field, conditions);
        } else {
          builder.cannot(action, subject, conditions);
        }
        return true; // CASL builder methods return void, so we return true to indicate success
      },
      build: () => builder.build({
        detectSubjectType: (item) =>
          item.constructor as ExtractSubjectType<DomainSubjects>,
      }),
    };

    // Apply domain-specific rules
    this.applyDomainRules(user, domainAbility);

    return domainAbility;
  }

  /**
   * Abstract method for applying domain-specific permission rules.
   *
   * This method should be implemented by subclasses to define the specific
   * permission logic for their domain. It receives the user and
   * a DomainAbility instance to configure.
   *
   * @param user - The user containing role
   * @param ability - The domain ability to configure with rules
   *
   * @example
   * ```typescript
   * protected applyDomainRules(user: User, ability: DomainAbility): void {
   *   // SUPER_ADMIN has full access
   *   if (user.role === UserRole.SUPER_ADMIN) {
   *     ability.can(UserActions.MANAGE, 'all');
   *     return;
   *   }
   *
   *   // ADMIN and BUSINESS can manage products
   *   if (user.role === UserRole.ADMIN || user.role === UserRole.BUSINESS) {
   *     ability.can(UserActions.MANAGE, 'Product');
   *   }
   *
   *   // CLIENT can only read products
   *   if (user.role === UserRole.CLIENT) {
   *     ability.can(UserActions.READ, 'Product');
   *     ability.cannot(UserActions.DELETE, 'Product');
   *   }
   * }
   * ```
   */
  protected abstract applyDomainRules(user: User, ability: DomainAbility): void;

  /**
   * Checks if a user has a specific role.
   *
   * @param user - The user to check
   * @param role - The role to check for
   * @returns boolean - True if the user has the role, false otherwise
   *
   * @example
   * ```typescript
   * if (this.hasRole(user, UserRole.ADMIN)) {
   *   ability.can(UserActions.MANAGE, 'Product');
   * }
   * ```
   */
  protected hasRole(user: User, role: UserRole): boolean {
    return user.role === role;
  }

  /**
   * Checks if a user has any of the specified roles.
   *
   * This method is useful for checking multiple alternative roles
   * where having any one of them is sufficient.
   *
   * @param user - The user to check
   * @param roles - Array of roles to check for
   * @returns boolean - True if the user has at least one of the roles, false otherwise
   *
   * @example
   * ```typescript
   * if (this.hasAnyRole(user, [UserRole.ADMIN, UserRole.BUSINESS])) {
   *   ability.can(UserActions.MANAGE, 'Product');
   * }
   * ```
   */
  protected hasAnyRole(user: User, roles: UserRole[]): boolean {
    return roles.includes(user.role);
  }

  /**
   * Checks if a user is an admin-level user (ADMIN, BUSINESS, or SUPER_ADMIN).
   *
   * @param user - The user to check
   * @returns boolean - True if the user is admin-level, false otherwise
   *
   * @example
   * ```typescript
   * if (this.isAdmin(user)) {
   *   ability.can(UserActions.MANAGE, 'all');
   * }
   * ```
   */
  protected isAdmin(user: User): boolean {
    return [UserRole.ADMIN, UserRole.BUSINESS, UserRole.SUPER_ADMIN].includes(user.role);
  }

  /**
   * Checks if a user is a super admin.
   *
   * @param user - The user to check
   * @returns boolean - True if the user is super admin, false otherwise
   *
   * @example
   * ```typescript
   * if (this.isSuperAdmin(user)) {
   *   ability.can(UserActions.MANAGE, 'all');
   * }
   * ```
   */
  protected isSuperAdmin(user: User): boolean {
    return user.role === UserRole.SUPER_ADMIN;
  }

  /**
   * Gets field-level restrictions for a specific subject and user.
   *
   * This method can be overridden by subclasses to provide domain-specific
   * field restrictions. By default, it returns an empty object (no restrictions).
   *
   * @param user - The user
   * @param subject - The subject/entity name
   * @returns FieldRestrictions - Object mapping field names to boolean restrictions
   *
   * @example
   * ```typescript
   * protected getFieldRestrictions(user: User, subject: string): FieldRestrictions {
   *   if (subject === 'Product' && user.role === UserRole.CLIENT) {
   *     return {
   *       cost: false,       // Cannot access cost
   *       description: true, // Can access description
   *       name: true         // Can access name
   *     };
   *   }
   *   return {};
   * }
   * ```
   */
  protected getFieldRestrictions(user: User, subject: string): FieldRestrictions {
    // Override in subclasses to provide field-level restrictions
    return {};
  }

  /**
   * Gets conditions for a specific subject and user.
   *
   * This method can be overridden by subclasses to provide domain-specific
   * conditions. By default, it returns an empty object (no conditions).
   *
   * @param user - The user
   * @param subject - The subject/entity name
   * @returns AbilityConditions - Object containing conditions for permission checks
   *
   * @example
   * ```typescript
   * protected getConditions(user: User, subject: string): AbilityConditions {
   *   if (subject === 'Sale' && user.role === UserRole.CLIENT) {
   *     return {
   *       clientId: user.id,  // Only own sales
   *       status: 'active'    // Only active sales
   *     };
   *   }
   *   return {};
   * }
   * ```
   */
  protected getConditions(user: User, subject: string): AbilityConditions {
    // Override in subclasses to provide conditions
    return {};
  }
} 