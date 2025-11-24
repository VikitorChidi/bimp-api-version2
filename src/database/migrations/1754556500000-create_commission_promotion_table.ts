import { MigrationInterface, QueryRunner, Table, TableIndex, TableForeignKey } from 'typeorm';

export class CreateCommissionPromotionTable1754556500000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'commission_promotions',
              columns: [
                  { name: 'id', type: 'bigint', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
                  { name: 'version', type: 'int', default: 1 },
                  { name: 'status', type: 'varchar' },
                  { name: 'created_at', type: 'timestamp', default: 'now()' },
                  { name: 'created_by', type: 'varchar' },
                  { name: 'updated_at', type: 'timestamp', default: 'now()' },
                  { name: 'updated_by', type: 'varchar', isNullable: true },
                  { name: 'deleted_at', type: 'timestamp', isNullable: true },
                  { name: 'name', type: 'varchar' },
                  { name: 'tenant_id', type: 'bigint' },
                  { name: 'product_category', type: 'varchar', isNullable: true },
                  { name: 'product_id', type: 'bigint', isNullable: true },
                  { name: 'rule_type', type: 'varchar' },
                  { name: 'value', type: 'decimal', precision: 10, scale: 2 },
                  { name: 'start_date', type: 'timestamp' },
                  { name: 'end_date', type: 'timestamp' },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'commission_promotions',
          new TableIndex({
              name: 'IDX_COMMISSION_PROMOTION_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );

        await queryRunner.createForeignKey(
          'commission_promotions',
          new TableForeignKey({
              columnNames: ['tenant_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'agencies',
              onDelete: 'CASCADE',
          }),
        );

        await queryRunner.createForeignKey(
          'commission_promotions',
          new TableForeignKey({
              columnNames: ['product_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'products',
              onDelete: 'SET NULL',
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable('commission_promotions');
        const fks = table.foreignKeys;
        for (const fk of fks) {
            await queryRunner.dropForeignKey('commission_promotions', fk);
        }
        await queryRunner.dropIndex('commission_promotions', 'IDX_COMMISSION_PROMOTION_FIELDS');
        await queryRunner.dropTable('commission_promotions');
    }

}
