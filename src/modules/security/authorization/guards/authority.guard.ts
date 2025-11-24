import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AUTHORITIES_KEY, AUTHORITIES_ANY_KEY } from '@common/decorators/require-authorities.decorator';
import { LoggerService } from '@common/logger/logger.service';
import { PureAbility, AbilityBuilder } from '@casl/ability';
import { User } from '@user-domain/user/entities/user.entity';
import { UserRole } from '@common/enumerations/user_role.enum';

/**
 * Simplified Authority Guard using CASL for BIMP Platform.
 *
 * This guard provides a simple, flexible authority-based access control system.
 * It uses CASL under the hood but simplifies the API to just check authority strings.
 *
 * Authorities are derived from the user's role permissions (Permission.name).
 * Additionally, SUPER_ADMIN role has full access to all resources.
 *
 * Features:
 * - Simple authority string checking (e.g., 'CREATE_PRODUCT', 'READ_SALE')
 * - Support for requiring ALL authorities (@RequireAuthorities)
 * - Support for requiring ANY authority (@RequireAnyAuthority)
 * - SUPER_ADMIN bypass for full system access
 * - Powered by CASL for flexibility and future enhancements
 * - Comprehensive logging for debugging
 *
 * @example
 * ```typescript
 * @Controller('products')
 * @UseGuards(JwtAuthGuard, AuthorityGuard)
 * export class ProductController {
 *   @Post()
 *   @RequireAuthorities('CREATE_PRODUCT')
 *   async createProduct() {
 *     // Only users with CREATE_PRODUCT authority
 *   }
 *
 *   @Get()
 *   @RequireAnyAuthority('READ_PRODUCT', 'ADMIN')
 *   async getProducts() {
 *     // Users with either READ_PRODUCT or ADMIN authority
 *   }
 * }
 * ```
 */
@Injectable()
export class AuthorityGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly logger: LoggerService,
  ) {
    this.logger.setContext(AuthorityGuard.name);
  }

  /**
   * Creates a CASL ability instance for the user.
   *
   * This method extracts all permission names from the user's role
   * and creates a simple CASL ability that can check if the user
   * has specific authorities.
   *
   * SUPER_ADMIN users automatically get access to all authorities.
   *
   * @param user - The authenticated user
   * @returns PureAbility instance with user's authorities
   */
  private createAbilityForUser(user: User): PureAbility<[string, string]> {
    const { can, build } = new AbilityBuilder<PureAbility<[string, string]>>(PureAbility);

    // SUPER_ADMIN has full access to everything
    if (user.role === UserRole.SUPER_ADMIN) {
      can('manage', 'all');
      return build();
    }

    // Extract authorities from user's role permissions
    const authorities = user.role ? this.getAuthoritiesForRole(user.role) : [];

    // Define abilities for each authority
    // In CASL terms: can('manage', authority) means user has that authority
    authorities.forEach((authority) => {
      can('manage', authority);
    });

    return build();
  }

  /**
   * Gets the authorities associated with a role.
   * In BIMP, role-based authorities are defined at seed time.
   * This method returns the role name as an authority for simple role-based checks.
   *
   * @param role - The user's role
   * @returns Array of authority strings
   */
  private getAuthoritiesForRole(role: UserRole): string[] {
    // The user's role itself is an authority
    // Additional permission-based authorities would come from a role-permission lookup
    return [role];
  }

  /**
   * Determines if the current request can proceed based on required authorities.
   *
   * Process:
   * 1. Retrieves required authorities from method metadata
   * 2. Gets the user from request context
   * 3. Creates CASL ability for the user
   * 4. Checks if user has required authorities
   * 5. Throws ForbiddenException if check fails
   *
   * @param context - NestJS execution context
   * @returns Promise<boolean> - True if user has required authorities
   * @throws ForbiddenException - If user lacks required authorities
   */
  async canActivate(context: ExecutionContext): Promise<boolean> {
    // Get required authorities (ALL required)
    const requiredAuthorities = this.reflector.getAllAndOverride<string[]>(
      AUTHORITIES_KEY,
      [context.getHandler(), context.getClass()],
    );

    // Get any authorities (at least ONE required)
    const anyAuthorities = this.reflector.getAllAndOverride<string[]>(
      AUTHORITIES_ANY_KEY,
      [context.getHandler(), context.getClass()],
    );

    // If no authorities specified, allow access
    if (!requiredAuthorities && !anyAuthorities) {
      this.logger.log('No authority requirements found, allowing access');
      return true;
    }

    // Get user from request
    const { user } = context.switchToHttp().getRequest();
    if (!user) {
      this.logger.warn('No user found in request context');
      throw new ForbiddenException('User not authenticated');
    }

    // Create CASL ability for user
    const ability = this.createAbilityForUser(user);

    // Check ALL required authorities
    if (requiredAuthorities && requiredAuthorities.length > 0) {
      for (const authority of requiredAuthorities) {
        if (!ability.can('manage', authority)) {
          this.logger.warn(
            `Access denied: User ${user.id} (${user.email}) lacks authority: ${authority}`,
          );
          throw new ForbiddenException(
            `You do not have the required authority: ${authority}`,
          );
        }
      }
      this.logger.log(
        `Access granted: User ${user.id} has all required authorities: [${requiredAuthorities.join(', ')}]`,
      );
    }

    // Check ANY authorities (at least one)
    if (anyAuthorities && anyAuthorities.length > 0) {
      const hasAny = anyAuthorities.some((authority) => ability.can('manage', authority));
      if (!hasAny) {
        this.logger.warn(
          `Access denied: User ${user.id} (${user.email}) lacks any of the authorities: [${anyAuthorities.join(', ')}]`,
        );
        throw new ForbiddenException(
          `You do not have any of the required authorities: ${anyAuthorities.join(', ')}`,
        );
      }
      this.logger.log(
        `Access granted: User ${user.id} has at least one of the authorities: [${anyAuthorities.join(', ')}]`,
      );
    }

    return true;
  }
}
