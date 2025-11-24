import { MigrationInterface, QueryRunner, Table, TableIndex, TableForeignKey } from 'typeorm';

export class CreateNotificationSettingTable1754557100000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'notification_settings',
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
                  { name: 'receive_new_listing_alerts', type: 'boolean', default: true },
                  { name: 'price_drop_notifications', type: 'boolean', default: true },
                  { name: 'open_house_notifications', type: 'boolean', default: true },
                  { name: 'status_change_notifications', type: 'boolean', default: true },
                  { name: 'notification_frequency', type: 'varchar', default: "'instant'" },
                  { name: 'notification_method', type: 'varchar', default: "'not_specified'" },
                  { name: 'email', type: 'varchar' },
                  { name: 'user_id', type: 'bigint' },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'notification_settings',
          new TableIndex({
              name: 'IDX_NOTIFICATION_SETTING_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );

        await queryRunner.createForeignKey(
          'notification_settings',
          new TableForeignKey({
              columnNames: ['user_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'users',
              onDelete: 'CASCADE',
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable('notification_settings');
        const fk = table.foreignKeys.find(
          (fk) => fk.columnNames.indexOf('user_id') !== -1,
        );
        if (fk) {
            await queryRunner.dropForeignKey('notification_settings', fk);
        }
        await queryRunner.dropIndex('notification_settings', 'IDX_NOTIFICATION_SETTING_FIELDS');
        await queryRunner.dropTable('notification_settings');
    }

}
