import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateProductTable1754555700000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'products',
              columns: [
                  { name: 'id', type: 'bigint', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
                  { name: 'version', type: 'int', default: 1 },
                  { name: 'status', type: 'varchar' },
                  { name: 'created_at', type: 'timestamp', default: 'now()' },
                  { name: 'created_by', type: 'varchar' },
                  { name: 'updated_at', type: 'timestamp', default: 'now()' },
                  { name: 'updated_by', type: 'varchar', isNullable: true },
                  { name: 'deleted_at', type: 'timestamp', isNullable: true },
                  { name: 'tenant_id', type: 'bigint' },
                  { name: 'name', type: 'varchar' },
                  { name: 'description', type: 'text' },
                  { name: 'city', type: 'varchar' },
                  { name: 'landmark', type: 'jsonb' },
                  { name: 'local_government', type: 'varchar' },
                  { name: 'featured_image', type: 'varchar', isNullable: true },
                  { name: 'amenities', type: 'jsonb' },
                  { name: 'cogs', type: 'varchar' },
                  { name: 'price', type: 'decimal', precision: 15, scale: 2, default: 0 },
                  { name: 'product_type', type: 'varchar', default: "'land'" },
                  { name: 'quantity', type: 'int' },
                  { name: 'commission', type: 'decimal', precision: 15, scale: 2, isNullable: true },
                  { name: 'up_line_commission', type: 'decimal', precision: 15, scale: 2, isNullable: true },
                  { name: 'top_line_commission', type: 'decimal', precision: 15, scale: 2, isNullable: true },
                  { name: 'product_status', type: 'varchar', default: "'available'" },
                  { name: 'listing_date', type: 'timestamp' },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'products',
          new TableIndex({
              name: 'IDX_PRODUCT_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropIndex('products', 'IDX_PRODUCT_FIELDS');
        await queryRunner.dropTable('products');
    }

}
