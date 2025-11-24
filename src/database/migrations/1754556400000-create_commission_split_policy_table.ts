import { MigrationInterface, QueryRunner, Table, TableIndex, TableForeignKey } from 'typeorm';

export class CreateCommissionSplitPolicyTable1754556400000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'commission_split_policies',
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
                  { name: 'split_rules', type: 'jsonb' },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'commission_split_policies',
          new TableIndex({
              name: 'IDX_COMMISSION_SPLIT_POLICY_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );

        await queryRunner.createForeignKey(
          'commission_split_policies',
          new TableForeignKey({
              columnNames: ['tenant_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'agencies',
              onDelete: 'CASCADE',
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable('commission_split_policies');
        const fks = table.foreignKeys;
        for (const fk of fks) {
            await queryRunner.dropForeignKey('commission_split_policies', fk);
        }
        await queryRunner.dropIndex('commission_split_policies', 'IDX_COMMISSION_SPLIT_POLICY_FIELDS');
        await queryRunner.dropTable('commission_split_policies');
    }

}
