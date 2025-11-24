import { MigrationInterface, QueryRunner, Table, TableIndex, TableForeignKey } from 'typeorm';

export class CreateSaleTable1754555900000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'sales',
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
                  { name: 'product_id', type: 'bigint' },
                  { name: 'plan_id', type: 'bigint' },
                  { name: 'buyer_id', type: 'bigint' },
                  { name: 'realtor_id', type: 'bigint', isNullable: true },
                  { name: 'payment_type', type: 'varchar', default: "'full'" },
                  { name: 'amount', type: 'decimal', precision: 15, scale: 2 },
                  { name: 'default', type: 'varchar', isNullable: true },
                  { name: 'instalment_count', type: 'int' },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'sales',
          new TableIndex({
              name: 'IDX_SALE_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );

        await queryRunner.createForeignKey(
          'sales',
          new TableForeignKey({
              columnNames: ['product_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'products',
              onDelete: 'CASCADE',
          }),
        );

        await queryRunner.createForeignKey(
          'sales',
          new TableForeignKey({
              columnNames: ['plan_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'payment_plans',
              onDelete: 'CASCADE',
          }),
        );

        await queryRunner.createForeignKey(
          'sales',
          new TableForeignKey({
              columnNames: ['buyer_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'users',
              onDelete: 'CASCADE',
          }),
        );

        await queryRunner.createForeignKey(
          'sales',
          new TableForeignKey({
              columnNames: ['realtor_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'users',
              onDelete: 'SET NULL',
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const salesTable = await queryRunner.getTable('sales');
        const fks = salesTable.foreignKeys;
        for (const fk of fks) {
            await queryRunner.dropForeignKey('sales', fk);
        }
        await queryRunner.dropIndex('sales', 'IDX_SALE_FIELDS');
        await queryRunner.dropTable('sales');
    }

}
