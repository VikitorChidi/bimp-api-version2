import { Injectable } from "@nestjs/common";
import { LoggerService } from "@common/logger/logger.service";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Permission } from "@security/authorization/permission/entities/permission.entity";
import { permissions, roles, rootUser } from "./data";
import { Role } from "@security/authorization/role/entities/role.entity";
import { User } from "@user-domain/user/entities/user.entity";
import { Auth } from "@security/authentication/entities/auth.entity";
import { UserRole } from "@common/enumerations/user_role.enum";
import { EntityStatus } from "@common/base.entity";

@Injectable()
export class EntitiesSeederService {
  constructor(
    private readonly logger: LoggerService,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Auth)
    private readonly authRepository: Repository<Auth>,
    @InjectRepository(Permission)
    private readonly permissionRepo: Repository<Permission>,
    @InjectRepository(Role)
    private readonly roleRepo: Repository<Role>,
  ) {
    this.logger.setContext(EntitiesSeederService.name);
  }

  async seed(): Promise<void> {
    await this.seedPermissions();
    await this.seedRoles();
    await this.seedRootUser();
    this.logger.log('Seeding completed.');
  }

  private async seedPermissions(): Promise<void> {
    try {
      // Check if permissions already exist
      const existingCount = await this.permissionRepo.count();
      if (existingCount > 0) {
        this.logger.log(`Permissions already seeded (${existingCount} found). Skipping...`);
        return;
      }

      const createdPermissions = await Promise.all(
        permissions.map((permission) =>
          this.permissionRepo.save(
            this.permissionRepo.create(permission),
          ),
        ),
      );
      this.logger.log(`Created ${createdPermissions.length} permissions.`);
    } catch (error) {
      this.logger.error('Something went wrong while seeding permissions', error.stack);
      throw new Error(error.stack);
    }
  }

  private async seedRoles(): Promise<void> {
    try {
      // Check if roles already exist
      const existingCount = await this.roleRepo.count();
      if (existingCount > 0) {
        this.logger.log(`Roles already seeded (${existingCount} found). Skipping...`);
        return;
      }

      const allPermissions = await this.permissionRepo.find();

      // Define role-to-authorities mapping for BIMP
      const rolePermissionsMap: Record<string, string[]> = {
        // SUPER_ADMIN - Full system access
        [UserRole.SUPER_ADMIN]: ['SUPER_ADMIN'],

        // BUSINESS - Agency/Tenant owner
        [UserRole.BUSINESS]: [
          'ADMIN',
          // User Management
          'CREATE_USER', 'READ_USER', 'UPDATE_USER', 'DELETE_USER', 'MANAGE_USERS',
          // Product Management
          'CREATE_PRODUCT', 'READ_PRODUCT', 'UPDATE_PRODUCT', 'DELETE_PRODUCT', 'MANAGE_PRODUCTS',
          // Sales Management
          'CREATE_SALE', 'READ_SALE', 'UPDATE_SALE', 'CANCEL_SALE', 'MANAGE_SALES',
          // Payment Management
          'CREATE_PAYMENT', 'READ_PAYMENT', 'UPDATE_PAYMENT', 'APPROVE_PAYMENT', 'DECLINE_PAYMENT', 'MANAGE_PAYMENTS',
          // Commission Management
          'READ_COMMISSION', 'CREATE_COMMISSION_RULE', 'UPDATE_COMMISSION_RULE', 'DELETE_COMMISSION_RULE', 'APPROVE_COMMISSION', 'MANAGE_COMMISSIONS',
          // Investment Management
          'CREATE_INVESTMENT', 'READ_INVESTMENT', 'UPDATE_INVESTMENT', 'DELETE_INVESTMENT', 'MANAGE_INVESTMENTS',
          // Wallet/Transaction Management
          'READ_WALLET', 'READ_TRANSACTION', 'CREATE_TRANSACTION', 'MANAGE_WALLETS', 'MANAGE_TRANSACTIONS',
          // Reports & Analytics
          'VIEW_REPORTS', 'VIEW_ANALYTICS', 'EXPORT_DATA',
          // Role Management
          'READ_ROLE', 'CREATE_ROLE', 'UPDATE_ROLE', 'DELETE_ROLE', 'MANAGE_ROLES', 'READ_PERMISSION',
          // Settings
          'READ_SETTINGS', 'UPDATE_SETTINGS', 'MANAGE_SETTINGS',
          // Documents
          'CREATE_DOCUMENT', 'READ_DOCUMENT', 'UPDATE_DOCUMENT', 'DELETE_DOCUMENT', 'MANAGE_DOCUMENTS',
          // Notifications
          'SEND_NOTIFICATION', 'READ_NOTIFICATION', 'MANAGE_NOTIFICATIONS',
        ],

        // ADMIN - Broad tenant access
        [UserRole.ADMIN]: [
          'ADMIN',
          // User Management
          'CREATE_USER', 'READ_USER', 'UPDATE_USER', 'DELETE_USER',
          // Product Management
          'CREATE_PRODUCT', 'READ_PRODUCT', 'UPDATE_PRODUCT', 'DELETE_PRODUCT',
          // Sales Management
          'CREATE_SALE', 'READ_SALE', 'UPDATE_SALE', 'CANCEL_SALE',
          // Payment Management
          'CREATE_PAYMENT', 'READ_PAYMENT', 'UPDATE_PAYMENT', 'APPROVE_PAYMENT', 'DECLINE_PAYMENT',
          // Commission Management
          'READ_COMMISSION', 'APPROVE_COMMISSION',
          // Investment Management
          'CREATE_INVESTMENT', 'READ_INVESTMENT', 'UPDATE_INVESTMENT', 'DELETE_INVESTMENT',
          // Wallet/Transaction Management
          'READ_WALLET', 'READ_TRANSACTION', 'CREATE_TRANSACTION',
          // Reports & Analytics
          'VIEW_REPORTS', 'VIEW_ANALYTICS', 'EXPORT_DATA',
          // Settings
          'READ_SETTINGS', 'UPDATE_SETTINGS',
          // Documents
          'CREATE_DOCUMENT', 'READ_DOCUMENT', 'UPDATE_DOCUMENT', 'DELETE_DOCUMENT',
          // Notifications
          'SEND_NOTIFICATION', 'READ_NOTIFICATION',
        ],

        // REALTOR - Sales and commission access
        [UserRole.REALTOR]: [
          // User (limited)
          'READ_USER',
          // Product
          'READ_PRODUCT',
          // Sales
          'CREATE_SALE', 'READ_SALE',
          // Payment
          'READ_PAYMENT',
          // Commission
          'READ_COMMISSION',
          // Wallet/Transaction
          'READ_WALLET', 'READ_TRANSACTION',
          // Documents
          'READ_DOCUMENT',
          // Notifications
          'READ_NOTIFICATION',
        ],

        // CLIENT - Purchase and investment access
        [UserRole.CLIENT]: [
          // Product
          'READ_PRODUCT',
          // Sales (own)
          'READ_SALE',
          // Payment (own)
          'CREATE_PAYMENT', 'READ_PAYMENT',
          // Investment
          'READ_INVESTMENT',
          // Wallet/Transaction (own)
          'READ_WALLET', 'READ_TRANSACTION',
          // Documents
          'READ_DOCUMENT',
          // Notifications
          'READ_NOTIFICATION',
        ],
      };

      // Create roles with their specific permissions
      const createdRoles = await Promise.all(
        roles.map(async (role) => {
          const authorityNames = rolePermissionsMap[role.name] || [];
          const rolePermissions = allPermissions.filter((permission) =>
            authorityNames.includes(permission.name),
          );

          this.logger.log(
            `Creating role ${role.name} with ${rolePermissions.length} permissions`,
          );

          return this.roleRepo.save(
            this.roleRepo.create({
              ...role,
              permissions: rolePermissions,
            }),
          );
        }),
      );

      this.logger.log(`Created ${createdRoles.length} roles.`);
    } catch (error) {
      this.logger.error(
        'Something went wrong while seeding roles',
        error.stack,
      );
      throw new Error(error.stack);
    }
  }

  private async seedRootUser(): Promise<void> {
    try {
      // Check if root user already exists
      const existingUser = await this.userRepository.findOne({
        where: { email: rootUser.email },
      });

      if (existingUser) {
        this.logger.log(`Root user already exists (${rootUser.email}). Skipping...`);
        return;
      }

      // Create the root user (global/system user with tenantId = 0)
      const user = this.userRepository.create({
        firstName: rootUser.firstName,
        lastName: rootUser.lastName,
        email: rootUser.email,
        phoneNumber: rootUser.phoneNumber,
        role: rootUser.role,
        nationality: rootUser.nationality,
        state: rootUser.state,
        verified: rootUser.verified,
        owner: rootUser.owner,
        onBoarded: rootUser.onBoarded,
        onBoardingToken: 'ROOT_USER',
        tenantId: 0, // Global/System user
        status: EntityStatus.ACTIVE,
        createdBy: 'SYSTEM',
      });

      const savedUser = await this.userRepository.save(user);

      // Create the auth record for the root user
      const auth = this.authRepository.create({
        passwordHash: rootUser.password,
        verified: true,
        verificationDate: new Date(),
        failedLoginCount: 0,
        user: savedUser,
        status: EntityStatus.ACTIVE,
        createdBy: 'SYSTEM',
      });

      await this.authRepository.save(auth);

      this.logger.log(`Created root user: ${rootUser.email}`);
    } catch (error) {
      this.logger.error('Something went wrong while seeding root user', error.stack);
      throw new Error(error.stack);
    }
  }
}
