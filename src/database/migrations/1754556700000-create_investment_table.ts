import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateInvestmentTable1754556700000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'investments',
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
                  { name: 'city', type: 'varchar' },
                  { name: 'location', type: 'varchar' },
                  { name: 'asset_type', type: 'varchar', default: "'land'" },
                  { name: 'quantity', type: 'int' },
                  { name: 'available', type: 'int' },
                  { name: 'description', type: 'text' },
                  { name: 'featured_image', type: 'varchar', isNullable: true },
                  { name: 'amenities', type: 'jsonb', isNullable: true },
                  { name: 'unit_price', type: 'decimal', precision: 15, scale: 2, default: 0 },
                  { name: 'tenor', type: 'int' },
                  { name: 'roi', type: 'decimal', precision: 5, scale: 2 },
                  { name: 'tenor_date', type: 'timestamp' },
                  { name: 'investment_status', type: 'varchar', default: "'available'" },
                  { name: 'listing_date', type: 'timestamp' },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'investments',
          new TableIndex({
              name: 'IDX_INVESTMENT_FIELDS',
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
        await queryRunner.dropIndex('investments', 'IDX_INVESTMENT_FIELDS');
        await queryRunner.dropTable('investments');
    }

}
