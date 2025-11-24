import { MigrationInterface, QueryRunner, Table, TableIndex, TableForeignKey } from 'typeorm';

export class CreateWalletTable1754555500000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'wallets',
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
                  { name: 'type', type: 'varchar', default: "'client'" },
                  { name: 'income', type: 'decimal', precision: 15, scale: 2, default: 0 },
                  { name: 'withdraw', type: 'decimal', precision: 15, scale: 2, default: 0 },
                  { name: 'balance', type: 'decimal', precision: 15, scale: 2, default: 0 },
                  { name: 'user_id', type: 'bigint', isNullable: true },
                  { name: 'agency_id', type: 'bigint', isNullable: true },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'wallets',
          new TableIndex({
              name: 'IDX_WALLET_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );

        await queryRunner.createForeignKey(
          'wallets',
          new TableForeignKey({
              columnNames: ['user_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'users',
              onDelete: 'CASCADE',
          }),
        );

        await queryRunner.createForeignKey(
          'wallets',
          new TableForeignKey({
              columnNames: ['agency_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'agencies',
              onDelete: 'CASCADE',
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const walletsTable = await queryRunner.getTable('wallets');
        const userFk = walletsTable.foreignKeys.find(
          (fk) => fk.columnNames.indexOf('user_id') !== -1,
        );
        if (userFk) {
            await queryRunner.dropForeignKey('wallets', userFk);
        }
        const agencyFk = walletsTable.foreignKeys.find(
          (fk) => fk.columnNames.indexOf('agency_id') !== -1,
        );
        if (agencyFk) {
            await queryRunner.dropForeignKey('wallets', agencyFk);
        }
        await queryRunner.dropIndex('wallets', 'IDX_WALLET_FIELDS');
        await queryRunner.dropTable('wallets');
    }

}
