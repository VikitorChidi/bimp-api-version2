import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Req,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../authentication/guard/jwt-auth.guard';
import { AuthorityGuard } from '../guards/authority.guard';
import {
  RequireAuthorities,
  RequireAnyAuthority,
} from '@common/decorators/require-authorities.decorator';
import { Public } from '@common/decorators/public.decorator';

/**
 * Example Product Controller demonstrating Authority-Based Access Control for BIMP.
 *
 * This is a complete example showing how to use the simplified
 * authority system powered by CASL for real estate investment management.
 *
 * Key Features Demonstrated:
 * 1. Public routes (no authentication)
 * 2. Authenticated routes (no specific authority)
 * 3. Single authority requirement
 * 4. Multiple authority requirements (ALL)
 * 5. Any authority requirement (OR logic)
 * 6. Controller-level guards
 * 7. Method-level authority checks
 *
 * BIMP User Roles:
 * - SUPER_ADMIN: Full system access (bypasses all authority checks)
 * - BUSINESS: Agency/Tenant owner with management permissions
 * - ADMIN: Administrator with broad tenant access
 * - REALTOR: Sales and commission access
 * - CLIENT: Limited access to own data
 *
 * To use this example:
 * 1. Remove the `.example.ts` extension
 * 2. Import into your module
 * 3. Create the required authorities in your database
 */
@ApiTags('Products (Authority Example)')
@ApiBearerAuth()
@Controller('products')
@UseGuards(JwtAuthGuard, AuthorityGuard) // Apply guards to ALL routes
export class ProductAuthorityControllerExample {
  /**
   * PUBLIC ROUTE - No authentication required
   *
   * Anyone can access this endpoint without being logged in.
   * Useful for displaying featured products to potential clients.
   */
  @Public()
  @Get('featured')
  @ApiOperation({ summary: 'Get featured products (Public)' })
  async getFeaturedProducts() {
    return {
      message: 'Public access - no authentication required',
      data: [
        { id: 1, name: 'Lekki Gardens Estate', type: 'LAND', featured: true },
        { id: 2, name: 'Victoria Island Apartments', type: 'APARTMENT', featured: true },
      ],
    };
  }

  /**
   * AUTHENTICATED ROUTE - Authentication required, no specific authority
   *
   * User must be logged in, but no specific authority is required.
   * All authenticated users (CLIENT, REALTOR, ADMIN, BUSINESS, SUPER_ADMIN) can access.
   */
  @Get()
  @ApiOperation({ summary: 'Get all products (Authenticated)' })
  async getAllProducts() {
    return {
      message: 'Authenticated access - any logged-in user can access',
      data: [
        { id: 1, name: 'Lekki Gardens Estate', type: 'LAND', price: 15000000 },
        { id: 2, name: 'Victoria Island Apartments', type: 'APARTMENT', price: 45000000 },
        { id: 3, name: 'Ikoyi Mansion', type: 'HOUSE', price: 120000000 },
      ],
    };
  }

  /**
   * SINGLE AUTHORITY - Requires 'READ_PRODUCT' authority
   *
   * User must have the READ_PRODUCT permission.
   * Typically available to: CLIENT, REALTOR, ADMIN, BUSINESS
   */
  @Get(':id')
  @RequireAuthorities('READ_PRODUCT')
  @ApiOperation({ summary: 'Get product by ID (Requires: READ_PRODUCT)' })
  async getProductById(@Param('id') id: string) {
    return {
      message: 'Requires READ_PRODUCT authority',
      data: {
        id,
        name: 'Lekki Gardens Estate',
        type: 'LAND',
        location: 'Lekki, Lagos',
        price: 15000000,
        units: 50,
        availableUnits: 35,
      },
    };
  }

  /**
   * SINGLE AUTHORITY - Requires 'CREATE_PRODUCT' authority
   *
   * Only users with CREATE_PRODUCT authority can create products.
   * Typically available to: ADMIN, BUSINESS
   */
  @Post()
  @RequireAuthorities('CREATE_PRODUCT')
  @ApiOperation({ summary: 'Create product (Requires: CREATE_PRODUCT)' })
  async createProduct(@Body() createDto: any) {
    return {
      message: 'Product created successfully',
      data: { id: 4, ...createDto },
    };
  }

  /**
   * MULTIPLE AUTHORITIES (ALL) - Requires both authorities
   *
   * User must have BOTH 'READ_PRODUCT' AND 'UPDATE_PRODUCT' authorities.
   * This ensures the user can view the product before updating it.
   */
  @Put(':id')
  @RequireAuthorities('READ_PRODUCT', 'UPDATE_PRODUCT')
  @ApiOperation({
    summary: 'Update product (Requires: READ_PRODUCT AND UPDATE_PRODUCT)',
  })
  async updateProduct(@Param('id') id: string, @Body() updateDto: any) {
    return {
      message: 'Product updated successfully',
      data: { id, ...updateDto },
    };
  }

  /**
   * SINGLE AUTHORITY - Requires 'DELETE_PRODUCT' authority
   *
   * Only users with DELETE_PRODUCT authority can delete products.
   * Typically available to: BUSINESS, SUPER_ADMIN
   */
  @Delete(':id')
  @RequireAuthorities('DELETE_PRODUCT')
  @ApiOperation({ summary: 'Delete product (Requires: DELETE_PRODUCT)' })
  async deleteProduct(@Param('id') id: string) {
    return {
      message: 'Product deleted successfully',
      data: { id },
    };
  }

  /**
   * ANY AUTHORITY (OR) - User needs at least ONE of the authorities
   *
   * User must have EITHER 'ADMIN' OR 'BUSINESS'.
   * This is useful for routes that multiple admin roles can access.
   */
  @Put(':id/inventory')
  @RequireAnyAuthority('ADMIN', 'BUSINESS')
  @ApiOperation({
    summary: 'Update product inventory (Requires: ADMIN OR BUSINESS)',
  })
  async updateInventory(
    @Param('id') id: string,
    @Body() inventoryDto: any,
  ) {
    return {
      message: 'Inventory updated successfully',
      data: { id, ...inventoryDto },
    };
  }

  /**
   * MULTIPLE AUTHORITIES FOR SENSITIVE OPERATION
   *
   * Requires multiple authorities for sensitive price updates.
   * User must have both UPDATE_PRODUCT and ADMIN authorities.
   */
  @Put(':id/price')
  @RequireAuthorities('UPDATE_PRODUCT', 'ADMIN')
  @ApiOperation({
    summary: 'Update product price (Requires: UPDATE_PRODUCT AND ADMIN)',
  })
  async updateProductPrice(
    @Param('id') id: string,
    @Body() priceDto: any,
  ) {
    return {
      message: 'Product price updated successfully',
      data: { id, price: priceDto.price },
    };
  }

  /**
   * BUSINESS ONLY - Only business owners can access
   *
   * Bulk operations typically reserved for agency owners.
   */
  @Post('bulk-import')
  @RequireAuthorities('BUSINESS')
  @ApiOperation({ summary: 'Bulk import products (Requires: BUSINESS)' })
  async bulkImportProducts(@Body() importDto: any) {
    return {
      message: 'Bulk import started',
      data: { jobId: '12345', status: 'processing' },
    };
  }

  /**
   * DYNAMIC AUTHORITY CHECKING IN CONTROLLER
   *
   * Sometimes you need to check authorities dynamically based on the request.
   * You can access the user's role from the request object.
   */
  @Get(':id/details')
  @RequireAuthorities('READ_PRODUCT')
  @ApiOperation({ summary: 'Get product details with dynamic authority check' })
  async getProductDetails(@Param('id') id: string, @Req() req: any) {
    const user = req.user;

    // Check user role for conditional data access
    const isAdmin = ['SUPER_ADMIN', 'BUSINESS', 'ADMIN'].includes(user.role);

    const product: any = {
      id,
      name: 'Lekki Gardens Estate',
      description: 'Premium land in Lekki, Lagos',
      type: 'LAND',
      location: 'Lekki, Lagos',
      price: 15000000,
    };

    // Admin users can see sensitive data
    if (isAdmin) {
      product.cost = 10000000;
      product.margin = 5000000;
      product.commission = 750000;
    }

    return {
      message: 'Product details',
      data: product,
    };
  }
}

/**
 * USAGE SUMMARY FOR BIMP
 *
 * Required Database Setup:
 *
 * 1. Permissions are seeded automatically via entities-seeder.service.ts
 *    Key BIMP permissions include:
 *    - READ_PRODUCT, CREATE_PRODUCT, UPDATE_PRODUCT, DELETE_PRODUCT
 *    - CREATE_SALE, READ_SALE, UPDATE_SALE, CANCEL_SALE
 *    - READ_PAYMENT, CREATE_PAYMENT, APPROVE_PAYMENT
 *    - READ_COMMISSION, APPROVE_COMMISSION
 *    - READ_INVESTMENT, CREATE_INVESTMENT
 *    - ADMIN, BUSINESS roles as authorities
 *
 * 2. Roles are mapped to permissions in entities-seeder.service.ts:
 *
 *    SUPER_ADMIN:
 *    - Automatically bypasses all authority checks
 *
 *    BUSINESS:
 *    - Full tenant management
 *    - All CRUD operations on products, sales, payments
 *    - Commission and investment management
 *    - Role and permission management
 *
 *    ADMIN:
 *    - Most CRUD operations
 *    - Cannot manage roles/permissions
 *    - Cannot delete critical data
 *
 *    REALTOR:
 *    - READ_PRODUCT, CREATE_SALE, READ_SALE
 *    - READ_PAYMENT, READ_COMMISSION
 *    - Limited to sales operations
 *
 *    CLIENT:
 *    - READ_PRODUCT, READ_SALE (own)
 *    - CREATE_PAYMENT, READ_PAYMENT (own)
 *    - READ_INVESTMENT (own)
 *
 * 3. Testing:
 * ```bash
 * # Login as client
 * POST /api/v1/auth/login
 * { "email": "client@example.com", "password": "..." }
 *
 * # Try to access products (should work - has READ_PRODUCT)
 * GET /api/v1/products
 * Authorization: Bearer {clientToken}
 *
 * # Try to create product (should fail - lacks CREATE_PRODUCT)
 * POST /api/v1/products
 * Authorization: Bearer {clientToken}
 *
 * # Login as business owner
 * POST /api/v1/auth/login
 * { "email": "business@example.com", "password": "..." }
 *
 * # Try to create product (should work)
 * POST /api/v1/products
 * Authorization: Bearer {businessToken}
 *
 * # Login as super admin (root user)
 * POST /api/v1/auth/login
 * { "email": "admin@bimp.io", "password": "B!mp@dm1n2024" }
 *
 * # Super admin can access everything
 * DELETE /api/v1/products/1
 * Authorization: Bearer {superAdminToken}
 * ```
 */
