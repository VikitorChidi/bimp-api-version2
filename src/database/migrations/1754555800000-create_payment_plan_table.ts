import { MigrationInterface, QueryRunner, Table, TableIndex, TableForeignKey } from 'typeorm';

export class CreatePaymentPlanTable1754555800000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'payment_plans',
              columns: [
                  { name: 'id', type: 'bigint', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
                  { name: 'version', type: 'int', default: 1 },
                  { name: 'status', type: 'varchar' },
                  { name: 'created_at', type: 'timestamp', default: 'now()' },
                  { name: 'created_by', type: 'varchar' },
                  { name: 'updated_at', type: 'timestamp', default: 'now()' },
                  { name: 'updated_by', type: 'varchar', isNullable: true },
                  { name: 'deleted_at', type: 'timestamp', isNullable: true },
                  { name: 'land_size', type: 'int', isNullable: true },
                  { name: 'duration', type: 'int' },
                  { name: 'amount', type: 'decimal', precision: 15, scale: 2 },
                  { name: 'description', type: 'varchar' },
                  { name: 'product_id', type: 'bigint' },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'payment_plans',
          new TableIndex({
              name: 'IDX_PAYMENT_PLAN_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );

        await queryRunner.createForeignKey(
          'payment_plans',
          new TableForeignKey({
              columnNames: ['product_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'products',
              onDelete: 'CASCADE',
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const paymentPlansTable = await queryRunner.getTable('payment_plans');
        const productFk = paymentPlansTable.foreignKeys.find(
          (fk) => fk.columnNames.indexOf('product_id') !== -1,
        );
        if (productFk) {
            await queryRunner.dropForeignKey('payment_plans', productFk);
        }
        await queryRunner.dropIndex('payment_plans', 'IDX_PAYMENT_PLAN_FIELDS');
        await queryRunner.dropTable('payment_plans');
    }

}
