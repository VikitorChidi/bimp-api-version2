import { Module } from '@nestjs/common';
import { RoleModule } from './role/role.module';
import { PermissionModule } from './permission/permission.module';
import { CaslAbilityFactoryService } from './casl-ability-factory/casl-ability-factory.service';
import { UnifiedAbilityFactory } from './casl-ability-factory/unified-ability.factory';
import { AuthorizationDomainAbilityFactory } from './casl-ability-factory/authorization-domain.ability.factory';
import { LoggerModule } from '@common/logger/logger.module';
import { AuthorityGuard } from './guards/authority.guard';
import { AuthorityService } from './services/authority.service';

/**
 * Authorization Module for BIMP Platform
 *
 * Provides Authority-Based Access Control (ABAC) using CASL.
 * Includes guards, services, and factories for managing user permissions.
 *
 * Key Components:
 * - AuthorityGuard: Guard for protecting routes based on user authorities
 * - AuthorityService: Service for programmatic authority checking
 * - UnifiedAbilityFactory: Factory for creating unified CASL abilities
 * - AuthorizationDomainAbilityFactory: Domain-specific ability factory
 *
 * User Roles (UserRole enum):
 * - SUPER_ADMIN: Full system access
 * - BUSINESS: Agency/Tenant owner with management permissions
 * - ADMIN: Administrator with broad tenant access
 * - REALTOR: Sales and commission access
 * - CLIENT: Limited access to own data
 */
@Module({
  imports: [RoleModule, PermissionModule, LoggerModule],
  providers: [
    CaslAbilityFactoryService,
    UnifiedAbilityFactory,
    AuthorizationDomainAbilityFactory,
    AuthorityGuard,
    AuthorityService,
  ],
  exports: [
    CaslAbilityFactoryService,
    UnifiedAbilityFactory,
    AuthorizationDomainAbilityFactory,
    AuthorityGuard,
    AuthorityService,
  ],
})
export class AuthorizationModule {}
