import { MigrationInterface, QueryRunner, Table, TableIndex, TableForeignKey } from 'typeorm';

export class CreateTransactionTable1754555600000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'transactions',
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
                  { name: 'amount', type: 'decimal', precision: 15, scale: 2 },
                  { name: 'type', type: 'varchar' },
                  { name: 'wallet_id', type: 'bigint', isNullable: true },
                  { name: 'user_id', type: 'bigint', isNullable: true },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'transactions',
          new TableIndex({
              name: 'IDX_TRANSACTION_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );

        await queryRunner.createForeignKey(
          'transactions',
          new TableForeignKey({
              columnNames: ['wallet_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'wallets',
              onDelete: 'CASCADE',
          }),
        );

        await queryRunner.createForeignKey(
          'transactions',
          new TableForeignKey({
              columnNames: ['user_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'users',
              onDelete: 'CASCADE',
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const transactionsTable = await queryRunner.getTable('transactions');
        const walletFk = transactionsTable.foreignKeys.find(
          (fk) => fk.columnNames.indexOf('wallet_id') !== -1,
        );
        if (walletFk) {
            await queryRunner.dropForeignKey('transactions', walletFk);
        }
        const userFk = transactionsTable.foreignKeys.find(
          (fk) => fk.columnNames.indexOf('user_id') !== -1,
        );
        if (userFk) {
            await queryRunner.dropForeignKey('transactions', userFk);
        }
        await queryRunner.dropIndex('transactions', 'IDX_TRANSACTION_FIELDS');
        await queryRunner.dropTable('transactions');
    }

}
