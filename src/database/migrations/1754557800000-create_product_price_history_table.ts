import { MigrationInterface, QueryRunner, Table, TableIndex, TableForeignKey } from 'typeorm';

export class CreateProductPriceHistoryTable1754557800000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'product_price_histories',
              columns: [
                  { name: 'id', type: 'bigint', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
                  { name: 'version', type: 'int', default: 1 },
                  { name: 'status', type: 'varchar' },
                  { name: 'created_at', type: 'timestamp', default: 'now()' },
                  { name: 'created_by', type: 'varchar' },
                  { name: 'updated_at', type: 'timestamp', default: 'now()' },
                  { name: 'updated_by', type: 'varchar', isNullable: true },
                  { name: 'deleted_at', type: 'timestamp', isNullable: true },
                  { name: 'year', type: 'int' },
                  { name: 'amount', type: 'decimal', precision: 15, scale: 2 },
                  { name: 'product_id', type: 'bigint' },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'product_price_histories',
          new TableIndex({
              name: 'IDX_PRODUCT_PRICE_HISTORY_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );

        await queryRunner.createForeignKey(
          'product_price_histories',
          new TableForeignKey({
              columnNames: ['product_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'products',
              onDelete: 'CASCADE',
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable('product_price_histories');
        const fk = table.foreignKeys.find(
          (fk) => fk.columnNames.indexOf('product_id') !== -1,
        );
        if (fk) {
            await queryRunner.dropForeignKey('product_price_histories', fk);
        }
        await queryRunner.dropIndex('product_price_histories', 'IDX_PRODUCT_PRICE_HISTORY_FIELDS');
        await queryRunner.dropTable('product_price_histories');
    }

}
