# Authority-Based Access Control System (CASL-Powered)

## Overview

This is a simplified, flexible authority-based access control system powered by CASL for the BIMP (Business Investment Management Platform). Instead of complex subject/action/field permissions, we use simple authority strings that map directly to Permission names in the database.

## Key Concepts

### What are Authorities?

Authorities are simply the **permission names** from your database. For example:
- `CREATE_PRODUCT`
- `READ_SALE`
- `UPDATE_PAYMENT`
- `MANAGE_COMMISSIONS`
- `VIEW_REPORTS`
- `SUPER_ADMIN` (special authority for platform super admins)

### How It Works

1. **User has a Role** → Role has **Permissions** → Each Permission has a **name**
2. **Permission names = Authorities**
3. User can access routes that require authorities they have
4. CASL checks if user has the required authorities

## Usage

### 1. Basic Usage - Require Single Authority

```typescript
import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@security/authentication/guard/jwt-auth.guard';
import { AuthorityGuard } from '@security/authorization/guards/authority.guard';
import { RequireAuthorities } from '@common/decorators/require-authorities.decorator';

@Controller('products')
@UseGuards(JwtAuthGuard, AuthorityGuard)  // Apply to all routes
export class ProductController {

  @Post()
  @RequireAuthorities('CREATE_PRODUCT')
  async createProduct() {
    // Only users with CREATE_PRODUCT authority can access
    return { message: 'Product created' };
  }

  @Get()
  @RequireAuthorities('READ_PRODUCT')
  async getProducts() {
    // Only users with READ_PRODUCT authority can access
    return { message: 'Products list' };
  }
}
```

### 2. Require Multiple Authorities (ALL)

User must have **ALL** specified authorities:

```typescript
@Put(':id')
@RequireAuthorities('READ_PRODUCT', 'UPDATE_PRODUCT')
async updateProduct(@Param('id') id: string) {
  // User must have BOTH READ_PRODUCT AND UPDATE_PRODUCT
  return { message: 'Product updated' };
}
```

### 3. Require Any Authority (OR Logic)

User must have **AT LEAST ONE** of the specified authorities:

```typescript
import { RequireAnyAuthority } from '@common/decorators/require-authorities.decorator';

@Get('dashboard')
@RequireAnyAuthority('ADMIN', 'SUPER_ADMIN', 'BUSINESS')
async getDashboard() {
  // User needs ADMIN OR SUPER_ADMIN OR BUSINESS
  return { message: 'Dashboard data' };
}
```

### 4. Mixed Public and Protected Routes

```typescript
import { Public } from '@common/decorators/public.decorator';

@Controller('products')
@UseGuards(JwtAuthGuard, AuthorityGuard)
export class ProductController {

  @Public()  // No authentication required
  @Get('featured')
  async getFeaturedProducts() {
    return { message: 'Public featured products' };
  }

  @Get()  // Authentication required, but no specific authority
  async getAllProducts() {
    return { message: 'All products (authenticated users)' };
  }

  @Post()
  @RequireAuthorities('CREATE_PRODUCT')  // Specific authority required
  async createProduct() {
    return { message: 'Product created' };
  }
}
```

### 5. Controller-Level Authorization

Apply authorities to entire controller:

```typescript
@Controller('admin')
@UseGuards(JwtAuthGuard, AuthorityGuard)
@RequireAuthorities('ADMIN')  // All routes require ADMIN authority
export class AdminController {

  @Get('users')
  async getUsers() {
    // Requires ADMIN (from controller)
  }

  @Get('settings')
  async getSettings() {
    // Requires ADMIN (from controller)
  }

  @Post('backup')
  @RequireAuthorities('ADMIN', 'MANAGE_BACKUPS')  // Requires BOTH
  async createBackup() {
    // Requires ADMIN (from controller) AND MANAGE_BACKUPS (from method)
  }
}
```

## BIMP Authority Patterns

### User & Access Management

```typescript
// User Management
'CREATE_USER'
'READ_USER'
'UPDATE_USER'
'DELETE_USER'
'MANAGE_USERS'          // Full user management

// Realtor Management
'CREATE_REALTOR'
'READ_REALTOR'
'UPDATE_REALTOR'
'DELETE_REALTOR'
'MANAGE_REALTORS'       // Full realtor management
'APPROVE_REALTOR'       // Approve/activate realtors

// Client Management
'CREATE_CLIENT'
'READ_CLIENT'
'UPDATE_CLIENT'
'DELETE_CLIENT'
'MANAGE_CLIENTS'        // Full client management
```

### Product & Real Estate

```typescript
// Product Management (Land, Buildings)
'CREATE_PRODUCT'
'READ_PRODUCT'
'UPDATE_PRODUCT'
'DELETE_PRODUCT'
'MANAGE_PRODUCTS'       // Full product management
'UPDATE_PRODUCT_PRICE'  // Change pricing
'MANAGE_PAYMENT_PLANS'  // Manage installment plans

// Product Status
'RESERVE_PRODUCT'       // Mark as reserved
'MARK_PRODUCT_SOLD'     // Mark as sold
```

### Sales & Payments

```typescript
// Sales Management
'CREATE_SALE'
'READ_SALE'
'UPDATE_SALE'
'DELETE_SALE'
'MANAGE_SALES'
'PROCESS_SALE'          // Process sale transactions

// Payment Management
'CREATE_PAYMENT'
'READ_PAYMENT'
'UPDATE_PAYMENT'
'DELETE_PAYMENT'
'MANAGE_PAYMENTS'
'APPROVE_PAYMENT'       // Approve pending payments
'DECLINE_PAYMENT'       // Decline payments
'PROCESS_REFUND'        // Process payment refunds
```

### Commission Management

```typescript
// Commission Operations
'READ_COMMISSION'
'UPDATE_COMMISSION'
'MANAGE_COMMISSIONS'
'PAY_COMMISSION'        // Disburse commissions
'DECLINE_COMMISSION'    // Decline commission requests

// Commission Configuration
'CREATE_COMMISSION_RULE'
'READ_COMMISSION_RULE'
'UPDATE_COMMISSION_RULE'
'DELETE_COMMISSION_RULE'
'MANAGE_COMMISSION_RULES'

// Commission Split Policies
'CREATE_SPLIT_POLICY'
'READ_SPLIT_POLICY'
'UPDATE_SPLIT_POLICY'
'DELETE_SPLIT_POLICY'
'MANAGE_SPLIT_POLICIES'

// Commission Promotions
'CREATE_COMMISSION_PROMOTION'
'READ_COMMISSION_PROMOTION'
'UPDATE_COMMISSION_PROMOTION'
'DELETE_COMMISSION_PROMOTION'
'MANAGE_COMMISSION_PROMOTIONS'
```

### Investment Management

```typescript
// Investment Products
'CREATE_INVESTMENT'
'READ_INVESTMENT'
'UPDATE_INVESTMENT'
'DELETE_INVESTMENT'
'MANAGE_INVESTMENTS'

// User Investments
'READ_USER_INVESTMENT'
'APPROVE_USER_INVESTMENT'
'DECLINE_USER_INVESTMENT'
'MANAGE_USER_INVESTMENTS'

// Investment Payments
'READ_INVESTMENT_PAYMENT'
'APPROVE_INVESTMENT_PAYMENT'
'MANAGE_INVESTMENT_PAYMENTS'
```

### Financial Management

```typescript
// Wallet Operations
'READ_WALLET'
'UPDATE_WALLET'
'MANAGE_WALLETS'
'PROCESS_PAYOUT'        // Initiate wallet payouts
'TOPUP_WALLET'          // Add funds to wallet

// Transaction Management
'READ_TRANSACTION'
'MANAGE_TRANSACTIONS'
'EXPORT_TRANSACTIONS'   // Export transaction data
```

### Agency/Tenant Management

```typescript
// Agency Operations
'CREATE_AGENCY'
'READ_AGENCY'
'UPDATE_AGENCY'
'DELETE_AGENCY'
'MANAGE_AGENCIES'
'VERIFY_AGENCY'         // Verify agency accounts

// Agency Settings
'UPDATE_AGENCY_BRANDING'   // Logo, colors
'UPDATE_AGENCY_SETTINGS'   // General settings
```

### Documents & Notifications

```typescript
// Document Templates
'CREATE_DOCUMENT_TEMPLATE'
'READ_DOCUMENT_TEMPLATE'
'UPDATE_DOCUMENT_TEMPLATE'
'DELETE_DOCUMENT_TEMPLATE'
'MANAGE_DOCUMENT_TEMPLATES'

// Generated Documents
'READ_GENERATED_DOCUMENT'
'GENERATE_DOCUMENT'
'DELETE_GENERATED_DOCUMENT'

// Email Management
'READ_EMAIL_LOG'
'SEND_EMAIL'
'MANAGE_EMAIL_TEMPLATES'

// Notification Settings
'READ_NOTIFICATION_SETTINGS'
'UPDATE_NOTIFICATION_SETTINGS'
```

### Administrative Operations

```typescript
// Requests Management
'READ_REQUEST'
'APPROVE_REQUEST'
'DECLINE_REQUEST'
'MANAGE_REQUESTS'

// Schedule Management
'CREATE_SCHEDULE'
'READ_SCHEDULE'
'UPDATE_SCHEDULE'
'DELETE_SCHEDULE'
'MANAGE_SCHEDULES'

// Reports & Analytics
'VIEW_REPORTS'
'VIEW_ANALYTICS'
'EXPORT_DATA'
'VIEW_DASHBOARD'

// System Administration
'MANAGE_ROLES'
'MANAGE_PERMISSIONS'
'MANAGE_SYSTEM_SETTINGS'
```

### Special Authorities

```typescript
// Super authorities for platform-wide access
'SUPER_ADMIN'           // Platform super administrator
'ADMIN'                 // Agency administrator
'BUSINESS'              // Business owner
```

## Role Hierarchies

### Client Role
```typescript
authorities: [
  'READ_PRODUCT',
  'READ_SALE',               // Own sales only (enforced in service layer)
  'READ_PAYMENT',            // Own payments only
  'CREATE_REQUEST',          // Submit ownership/plot requests
  'READ_REQUEST',            // View own requests
  'READ_INVESTMENT',
  'READ_USER_INVESTMENT',    // Own investments only
  'READ_WALLET',             // Own wallet only
  'READ_NOTIFICATION_SETTINGS',
  'UPDATE_NOTIFICATION_SETTINGS',
]
```

### Realtor Role
```typescript
authorities: [
  'READ_PRODUCT',
  'CREATE_SALE',             // Create sales for clients
  'READ_SALE',               // Own sales only
  'READ_COMMISSION',         // Own commissions only
  'READ_CLIENT',             // View referred clients
  'CREATE_CLIENT',           // Refer new clients
  'READ_WALLET',             // Own wallet only
  'READ_TRANSACTION',        // Own transactions only
  'READ_NOTIFICATION_SETTINGS',
  'UPDATE_NOTIFICATION_SETTINGS',
]
```

### Admin Role
```typescript
authorities: [
  'ADMIN',
  // User Management
  'MANAGE_USERS',
  'MANAGE_REALTORS',
  'APPROVE_REALTOR',
  'MANAGE_CLIENTS',
  // Product Management
  'MANAGE_PRODUCTS',
  'MANAGE_PAYMENT_PLANS',
  // Sales & Payments
  'MANAGE_SALES',
  'MANAGE_PAYMENTS',
  'APPROVE_PAYMENT',
  'DECLINE_PAYMENT',
  // Commissions
  'MANAGE_COMMISSIONS',
  'PAY_COMMISSION',
  // Investments
  'MANAGE_INVESTMENTS',
  'MANAGE_USER_INVESTMENTS',
  // Financial
  'MANAGE_WALLETS',
  'MANAGE_TRANSACTIONS',
  // Documents
  'MANAGE_DOCUMENT_TEMPLATES',
  'GENERATE_DOCUMENT',
  // Reports
  'VIEW_REPORTS',
  'VIEW_ANALYTICS',
  'EXPORT_DATA',
  'VIEW_DASHBOARD',
  // Requests
  'MANAGE_REQUESTS',
  'APPROVE_REQUEST',
  'DECLINE_REQUEST',
  // Schedules
  'MANAGE_SCHEDULES',
]
```

### Business Owner Role
```typescript
authorities: [
  'BUSINESS',
  // All Admin authorities plus...
  ...adminAuthorities,
  // Commission Configuration
  'MANAGE_COMMISSION_RULES',
  'MANAGE_SPLIT_POLICIES',
  'MANAGE_COMMISSION_PROMOTIONS',
  // Agency Management
  'UPDATE_AGENCY',
  'UPDATE_AGENCY_BRANDING',
  'UPDATE_AGENCY_SETTINGS',
  // Financial Control
  'PROCESS_PAYOUT',
  'TOPUP_WALLET',
  // System Settings
  'MANAGE_ROLES',
  'MANAGE_PERMISSIONS',
]
```

### Super Admin Role
```typescript
authorities: [
  'SUPER_ADMIN',
  // Platform-wide access
  'MANAGE_AGENCIES',
  'VERIFY_AGENCY',
  'CREATE_AGENCY',
  'DELETE_AGENCY',
  // All Business owner authorities
  ...businessOwnerAuthorities,
  // System Administration
  'MANAGE_SYSTEM_SETTINGS',
]
```

## Advanced Usage

### Programmatic Authority Checking

Check authorities in service layer:

```typescript
import { Injectable, ForbiddenException } from '@nestjs/common';
import { PureAbility, AbilityBuilder } from '@casl/ability';
import { User } from '@modules/user-domain/user/entities/user.entity';

@Injectable()
export class ProductService {

  private createAbilityForUser(user: User): PureAbility {
    const { can, build } = new AbilityBuilder(PureAbility);
    const authorities = user.role?.permissions?.map(p => p.name) || [];
    authorities.forEach(authority => can(authority));
    return build();
  }

  async updateProduct(user: User, productId: number, updates: any) {
    const ability = this.createAbilityForUser(user);

    // Check if user has UPDATE_PRODUCT authority
    if (!ability.can('UPDATE_PRODUCT')) {
      throw new ForbiddenException('You cannot update products');
    }

    // Additional business logic for price updates
    if (updates.price && !ability.can('UPDATE_PRODUCT_PRICE')) {
      delete updates.price;  // Remove unauthorized field
    }

    // Proceed with update
    return this.productRepository.update(productId, updates);
  }
}
```

### Custom Authority Service

Create a reusable service for authority checking:

```typescript
import { Injectable } from '@nestjs/common';
import { PureAbility, AbilityBuilder } from '@casl/ability';
import { User } from '@modules/user-domain/user/entities/user.entity';

@Injectable()
export class AuthorityService {

  /**
   * Create CASL ability for user
   */
  createAbilityForUser(user: User): PureAbility {
    const { can, build } = new AbilityBuilder(PureAbility);
    const authorities = user.role?.permissions?.map(p => p.name) || [];
    authorities.forEach(authority => can(authority));
    return build();
  }

  /**
   * Check if user has specific authority
   */
  hasAuthority(user: User, authority: string): boolean {
    const ability = this.createAbilityForUser(user);
    return ability.can(authority);
  }

  /**
   * Check if user has ALL specified authorities
   */
  hasAllAuthorities(user: User, authorities: string[]): boolean {
    const ability = this.createAbilityForUser(user);
    return authorities.every(auth => ability.can(auth));
  }

  /**
   * Check if user has ANY of the specified authorities
   */
  hasAnyAuthority(user: User, authorities: string[]): boolean {
    const ability = this.createAbilityForUser(user);
    return authorities.some(auth => ability.can(auth));
  }

  /**
   * Get all authorities for user
   */
  getUserAuthorities(user: User): string[] {
    return user.role?.permissions?.map(p => p.name) || [];
  }
}
```

Usage:

```typescript
@Injectable()
export class SaleService {
  constructor(private readonly authorityService: AuthorityService) {}

  async getSales(user: User, filters: any) {
    // Check authority
    if (!this.authorityService.hasAuthority(user, 'READ_SALE')) {
      throw new ForbiddenException('Cannot read sales');
    }

    // Clients and realtors can only see their own sales
    if (!this.authorityService.hasAnyAuthority(user, ['ADMIN', 'BUSINESS', 'SUPER_ADMIN'])) {
      if (user.role === 'CLIENT') {
        filters.buyerId = user.id;
      } else if (user.role === 'REALTOR') {
        filters.realtorId = user.id;
      }
    }

    return this.saleRepository.find({ where: filters });
  }
}
```

## Setting Up Authorities

### 1. Create Permissions in Database

```sql
-- User Management
INSERT INTO permissions (name, description) VALUES
('CREATE_USER', 'Can create new users'),
('READ_USER', 'Can view users'),
('UPDATE_USER', 'Can update user details'),
('DELETE_USER', 'Can delete users'),
('MANAGE_USERS', 'Full user management access');

-- Product Management
INSERT INTO permissions (name, description) VALUES
('CREATE_PRODUCT', 'Can create new products'),
('READ_PRODUCT', 'Can view products'),
('UPDATE_PRODUCT', 'Can update product details'),
('DELETE_PRODUCT', 'Can delete products'),
('MANAGE_PRODUCTS', 'Full product management access'),
('UPDATE_PRODUCT_PRICE', 'Can update product pricing');

-- Sales & Payments
INSERT INTO permissions (name, description) VALUES
('CREATE_SALE', 'Can create new sales'),
('READ_SALE', 'Can view sales'),
('UPDATE_SALE', 'Can update sale details'),
('MANAGE_SALES', 'Full sales management'),
('APPROVE_PAYMENT', 'Can approve pending payments'),
('DECLINE_PAYMENT', 'Can decline payments');

-- Commission Management
INSERT INTO permissions (name, description) VALUES
('READ_COMMISSION', 'Can view commissions'),
('MANAGE_COMMISSIONS', 'Full commission management'),
('PAY_COMMISSION', 'Can disburse commissions'),
('MANAGE_COMMISSION_RULES', 'Can manage commission rules');

-- Administrative
INSERT INTO permissions (name, description) VALUES
('ADMIN', 'Agency administrator'),
('BUSINESS', 'Business owner'),
('SUPER_ADMIN', 'Platform super administrator'),
('VIEW_REPORTS', 'Can view reports'),
('VIEW_ANALYTICS', 'Can view analytics dashboard');
```

### 2. Create Roles with Permissions

```typescript
// Via Seeder or API
const clientRole = await roleService.create({
  name: 'CLIENT',
  description: 'Regular client/buyer',
  permissionIds: [/* READ_PRODUCT, READ_SALE, READ_PAYMENT, etc. */],
});

const realtorRole = await roleService.create({
  name: 'REALTOR',
  description: 'Real estate agent',
  permissionIds: [/* READ_PRODUCT, CREATE_SALE, READ_COMMISSION, etc. */],
});

const adminRole = await roleService.create({
  name: 'ADMIN',
  description: 'Agency administrator',
  permissionIds: [/* ADMIN, MANAGE_PRODUCTS, MANAGE_SALES, etc. */],
});

const businessRole = await roleService.create({
  name: 'BUSINESS',
  description: 'Business/Agency owner',
  permissionIds: [/* BUSINESS, all admin permissions, plus commission config */],
});

const superAdminRole = await roleService.create({
  name: 'SUPER_ADMIN',
  description: 'Platform super administrator',
  permissionIds: [/* SUPER_ADMIN, all permissions */],
});
```

### 3. Assign Role to User

```typescript
// During registration or profile update
const user = await userService.create({
  email: 'client@example.com',
  firstName: 'John',
  lastName: 'Doe',
  roleId: clientRole.id,  // Assign CLIENT role
  tenantId: agency.id,    // Multi-tenant scope
});
```

## Multi-Tenant Considerations

BIMP is a multi-tenant platform where each Agency operates independently. Authority checks should consider tenant isolation:

```typescript
@Injectable()
export class ProductService {
  async getProducts(user: User, tenantId: number) {
    // Authority check
    if (!this.authorityService.hasAuthority(user, 'READ_PRODUCT')) {
      throw new ForbiddenException('Cannot read products');
    }

    // Tenant isolation - users can only access their tenant's products
    // Super admins may access any tenant
    const effectiveTenantId = this.authorityService.hasAuthority(user, 'SUPER_ADMIN')
      ? tenantId
      : user.tenantId;

    return this.productRepository.find({
      where: { tenantId: effectiveTenantId },
    });
  }
}
```

## Migration Guide

### From Old CASL System

**Before (Complex)**:
```typescript
@UseGuards(JwtAuthGuard, EnhancedAbilityGuard)
@CheckProductAbility(UserActions.READ, 'price')
async getProduct() { }
```

**After (Simple)**:
```typescript
@UseGuards(JwtAuthGuard, AuthorityGuard)
@RequireAuthorities('READ_PRODUCT')
async getProduct() { }
```

### From Permission Guard

**Before**:
```typescript
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Permissions('CREATE_PRODUCT', 'UPDATE_PRODUCT')
async createProduct() { }
```

**After (Same API, but CASL-powered)**:
```typescript
@UseGuards(JwtAuthGuard, AuthorityGuard)
@RequireAuthorities('CREATE_PRODUCT', 'UPDATE_PRODUCT')
async createProduct() { }
```

## Best Practices

### 1. Naming Conventions

Use clear, consistent naming:
- Format: `{ACTION}_{RESOURCE}`
- Examples: `CREATE_PRODUCT`, `READ_SALE`, `APPROVE_PAYMENT`
- Special authorities: `ADMIN`, `BUSINESS`, `SUPER_ADMIN`

### 2. Granularity

Create authorities at the right level:
- ✅ Good: `READ_PRODUCT`, `UPDATE_PRODUCT_PRICE`, `APPROVE_PAYMENT`
- ❌ Too broad: `MANAGE_EVERYTHING`
- ❌ Too granular: `UPDATE_PRODUCT_NAME`, `UPDATE_PRODUCT_DESCRIPTION`

### 3. Resource Ownership

Combine authority checks with ownership validation:

```typescript
async updateSale(user: User, saleId: number, updates: any) {
  // Check authority
  if (!this.authorityService.hasAuthority(user, 'UPDATE_SALE')) {
    throw new ForbiddenException();
  }

  // Check ownership (realtors can only update their own sales)
  const sale = await this.findById(saleId);
  if (!this.authorityService.hasAnyAuthority(user, ['ADMIN', 'BUSINESS', 'SUPER_ADMIN'])) {
    if (sale.realtorId !== user.id) {
      throw new ForbiddenException('Can only update your own sales');
    }
  }

  // Tenant isolation
  if (sale.tenantId !== user.tenantId) {
    throw new ForbiddenException('Cannot access sales from another agency');
  }

  return this.saleRepository.update(saleId, updates);
}
```

### 4. Default Deny

Always deny access by default:
- Routes without `@Public()` require authentication
- Routes with guards require specific authorities
- Service layer should validate ownership and tenant isolation

### 5. Logging

The `AuthorityGuard` logs all access attempts:
```typescript
// Successful access
Access granted: User 123 has all required authorities: [CREATE_PRODUCT]

// Denied access
Access denied: User 123 (john@example.com) lacks authority: UPDATE_PRODUCT
```

## Benefits of This Approach

### 1. Simplicity
- Simple string-based authorities
- Easy to understand and use
- No complex subject/action/field logic

### 2. Flexibility
- Powered by CASL for future enhancements
- Easy to add new authorities
- Can extend to complex rules if needed

### 3. Performance
- CASL is highly optimized
- Authorities cached in user's role (eager loaded)
- Minimal database queries

### 4. Maintainability
- Clear, declarative syntax
- Easy to audit permissions
- Simple to test

### 5. Database-Driven
- Authorities stored as Permission names in database
- Can be managed via admin UI
- No code changes needed to add authorities

### 6. Multi-Tenant Ready
- Works seamlessly with BIMP's multi-tenant architecture
- Tenant isolation enforced at service layer
- Super admin can override tenant boundaries

## Testing

### Unit Testing Controllers

```typescript
describe('ProductController', () => {
  it('should deny access without CREATE_PRODUCT authority', async () => {
    const mockUser = {
      id: 1,
      email: 'realtor@test.com',
      tenantId: 1,
      role: { permissions: [{ name: 'READ_PRODUCT' }] }
    };

    await expect(
      controller.createProduct()
    ).rejects.toThrow(ForbiddenException);
  });

  it('should allow access with CREATE_PRODUCT authority', async () => {
    const mockUser = {
      id: 1,
      email: 'admin@test.com',
      tenantId: 1,
      role: { permissions: [{ name: 'CREATE_PRODUCT' }] }
    };

    const result = await controller.createProduct();
    expect(result).toBeDefined();
  });
});
```

### Integration Testing

```typescript
describe('Product API', () => {
  it('POST /products should require CREATE_PRODUCT authority', async () => {
    const token = await loginAs('realtor');  // No CREATE_PRODUCT

    return request(app.getHttpServer())
      .post('/api/v1/products')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Test Land Plot' })
      .expect(403);
  });

  it('POST /products should succeed with CREATE_PRODUCT authority', async () => {
    const token = await loginAs('admin');  // Has CREATE_PRODUCT

    return request(app.getHttpServer())
      .post('/api/v1/products')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Test Land Plot', productType: 'land' })
      .expect(201);
  });
});
```

---

**Powered by CASL** | Simple, Flexible, Authority-Based Access Control for BIMP Platform
