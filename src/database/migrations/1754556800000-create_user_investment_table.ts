import { MigrationInterface, QueryRunner, Table, TableIndex, TableForeignKey } from 'typeorm';

export class CreateUserInvestmentTable1754556800000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'user_investments',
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
                  { name: 'user_id', type: 'bigint' },
                  { name: 'investment_id', type: 'bigint' },
                  { name: 'quantity', type: 'int' },
                  { name: 'amount', type: 'decimal', precision: 10, scale: 2 },
                  { name: 'payout', type: 'decimal', precision: 10, scale: 2, isNullable: true },
                  { name: 'date_of_payout', type: 'timestamp', isNullable: true },
                  { name: 'user_investment_status', type: 'varchar', default: "'reserved'" },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'user_investments',
          new TableIndex({
              name: 'IDX_USER_INVESTMENT_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );

        await queryRunner.createForeignKey(
          'user_investments',
          new TableForeignKey({
              columnNames: ['user_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'users',
              onDelete: 'CASCADE',
          }),
        );

        await queryRunner.createForeignKey(
          'user_investments',
          new TableForeignKey({
              columnNames: ['investment_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'investments',
              onDelete: 'CASCADE',
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable('user_investments');
        const fks = table.foreignKeys;
        for (const fk of fks) {
            await queryRunner.dropForeignKey('user_investments', fk);
        }
        await queryRunner.dropIndex('user_investments', 'IDX_USER_INVESTMENT_FIELDS');
        await queryRunner.dropTable('user_investments');
    }

}
