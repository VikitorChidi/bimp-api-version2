import { MigrationInterface, QueryRunner, Table, TableIndex, TableForeignKey } from 'typeorm';

export class CreateCommissionableRealtorTable1754556200000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'commissionable_realtors',
              columns: [
                  { name: 'id', type: 'bigint', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
                  { name: 'version', type: 'int', default: 1 },
                  { name: 'status', type: 'varchar' },
                  { name: 'created_at', type: 'timestamp', default: 'now()' },
                  { name: 'created_by', type: 'varchar' },
                  { name: 'updated_at', type: 'timestamp', default: 'now()' },
                  { name: 'updated_by', type: 'varchar', isNullable: true },
                  { name: 'deleted_at', type: 'timestamp', isNullable: true },
                  { name: 'user_id', type: 'bigint', isUnique: true },
                  { name: 'parent_id', type: 'bigint', isNullable: true },
                  { name: 'realtor_type', type: 'varchar' },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'commissionable_realtors',
          new TableIndex({
              name: 'IDX_COMMISSIONABLE_REALTOR_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );

        await queryRunner.createForeignKey(
          'commissionable_realtors',
          new TableForeignKey({
              columnNames: ['user_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'users',
              onDelete: 'CASCADE',
          }),
        );

        await queryRunner.createForeignKey(
          'commissionable_realtors',
          new TableForeignKey({
              columnNames: ['parent_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'commissionable_realtors',
              onDelete: 'SET NULL',
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable('commissionable_realtors');
        const fks = table.foreignKeys;
        for (const fk of fks) {
            await queryRunner.dropForeignKey('commissionable_realtors', fk);
        }
        await queryRunner.dropIndex('commissionable_realtors', 'IDX_COMMISSIONABLE_REALTOR_FIELDS');
        await queryRunner.dropTable('commissionable_realtors');
    }

}
