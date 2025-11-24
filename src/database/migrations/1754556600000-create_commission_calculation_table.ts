import { MigrationInterface, QueryRunner, Table, TableIndex, TableForeignKey } from 'typeorm';

export class CreateCommissionCalculationTable1754556600000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'commission_calculations',
              columns: [
                  { name: 'id', type: 'bigint', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
                  { name: 'version', type: 'int', default: 1 },
                  { name: 'status', type: 'varchar' },
                  { name: 'created_at', type: 'timestamp', default: 'now()' },
                  { name: 'created_by', type: 'varchar' },
                  { name: 'updated_at', type: 'timestamp', default: 'now()' },
                  { name: 'updated_by', type: 'varchar', isNullable: true },
                  { name: 'deleted_at', type: 'timestamp', isNullable: true },
                  { name: 'payment_id', type: 'bigint' },
                  { name: 'realtor_id', type: 'bigint' },
                  { name: 'gross_commission_amount', type: 'decimal', precision: 10, scale: 2 },
                  { name: 'net_commission_amount', type: 'decimal', precision: 10, scale: 2 },
                  { name: 'applied_rule_id', type: 'bigint', isNullable: true },
                  { name: 'applied_promotion_id', type: 'bigint', isNullable: true },
                  { name: 'calculation_snapshot', type: 'jsonb' },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'commission_calculations',
          new TableIndex({
              name: 'IDX_COMMISSION_CALCULATION_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );

        await queryRunner.createForeignKey(
          'commission_calculations',
          new TableForeignKey({
              columnNames: ['payment_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'payments',
              onDelete: 'CASCADE',
          }),
        );

        await queryRunner.createForeignKey(
          'commission_calculations',
          new TableForeignKey({
              columnNames: ['realtor_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'commissionable_realtors',
              onDelete: 'CASCADE',
          }),
        );

        await queryRunner.createForeignKey(
          'commission_calculations',
          new TableForeignKey({
              columnNames: ['applied_rule_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'commission_rules',
              onDelete: 'SET NULL',
          }),
        );

        await queryRunner.createForeignKey(
          'commission_calculations',
          new TableForeignKey({
              columnNames: ['applied_promotion_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'commission_promotions',
              onDelete: 'SET NULL',
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable('commission_calculations');
        const fks = table.foreignKeys;
        for (const fk of fks) {
            await queryRunner.dropForeignKey('commission_calculations', fk);
        }
        await queryRunner.dropIndex('commission_calculations', 'IDX_COMMISSION_CALCULATION_FIELDS');
        await queryRunner.dropTable('commission_calculations');
    }

}
