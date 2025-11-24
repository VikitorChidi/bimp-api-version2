import { MigrationInterface, QueryRunner, Table, TableIndex, TableForeignKey } from 'typeorm';

export class CreatePaymentTable1754556000000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'payments',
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
                  { name: 'receipt', type: 'varchar', isNullable: true },
                  { name: 'reference', type: 'varchar', isNullable: true },
                  { name: 'amount', type: 'decimal', precision: 15, scale: 2 },
                  { name: 'total_amount', type: 'decimal', precision: 15, scale: 2, default: 0 },
                  { name: 'instalment', type: 'int' },
                  { name: 'payment_date', type: 'timestamp' },
                  { name: 'due_date', type: 'timestamp', isNullable: true },
                  { name: 'payment_status', type: 'varchar', default: "'pending'" },
                  { name: 'source', type: 'varchar', isNullable: true },
                  { name: 'user_id', type: 'bigint' },
                  { name: 'product_id', type: 'bigint' },
                  { name: 'plan_id', type: 'bigint' },
                  { name: 'sale_id', type: 'bigint' },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'payments',
          new TableIndex({
              name: 'IDX_PAYMENT_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );

        await queryRunner.createForeignKey(
          'payments',
          new TableForeignKey({
              columnNames: ['user_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'users',
              onDelete: 'CASCADE',
          }),
        );

        await queryRunner.createForeignKey(
          'payments',
          new TableForeignKey({
              columnNames: ['product_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'products',
              onDelete: 'CASCADE',
          }),
        );

        await queryRunner.createForeignKey(
          'payments',
          new TableForeignKey({
              columnNames: ['plan_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'payment_plans',
              onDelete: 'CASCADE',
          }),
        );

        await queryRunner.createForeignKey(
          'payments',
          new TableForeignKey({
              columnNames: ['sale_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'sales',
              onDelete: 'CASCADE',
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const paymentsTable = await queryRunner.getTable('payments');
        const fks = paymentsTable.foreignKeys;
        for (const fk of fks) {
            await queryRunner.dropForeignKey('payments', fk);
        }
        await queryRunner.dropIndex('payments', 'IDX_PAYMENT_FIELDS');
        await queryRunner.dropTable('payments');
    }

}
