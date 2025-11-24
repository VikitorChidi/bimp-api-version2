import { MigrationInterface, QueryRunner, Table, TableIndex, TableForeignKey } from 'typeorm';

export class CreateSettingTable1754557400000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'settings',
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
                  { name: 'account_details', type: 'varchar', default: "'{}'" },
                  { name: 'notification_id', type: 'bigint', isUnique: true, isNullable: true },
                  { name: 'user_id', type: 'bigint' },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'settings',
          new TableIndex({
              name: 'IDX_SETTING_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );

        await queryRunner.createForeignKey(
          'settings',
          new TableForeignKey({
              columnNames: ['notification_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'notification_settings',
              onDelete: 'SET NULL',
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable('settings');
        const fk = table.foreignKeys.find(
          (fk) => fk.columnNames.indexOf('notification_id') !== -1,
        );
        if (fk) {
            await queryRunner.dropForeignKey('settings', fk);
        }
        await queryRunner.dropIndex('settings', 'IDX_SETTING_FIELDS');
        await queryRunner.dropTable('settings');
    }

}
