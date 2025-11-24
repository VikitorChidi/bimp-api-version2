import { MigrationInterface, QueryRunner, Table, TableIndex, TableForeignKey } from 'typeorm';

export class CreateNotificationTable1754557000000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'notifications',
              columns: [
                  { name: 'id', type: 'bigint', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
                  { name: 'version', type: 'int', default: 1 },
                  { name: 'status', type: 'varchar' },
                  { name: 'created_at', type: 'timestamp', default: 'now()' },
                  { name: 'created_by', type: 'varchar' },
                  { name: 'updated_at', type: 'timestamp', default: 'now()' },
                  { name: 'updated_by', type: 'varchar', isNullable: true },
                  { name: 'deleted_at', type: 'timestamp', isNullable: true },
                  { name: 'title', type: 'varchar' },
                  { name: 'message', type: 'text' },
                  { name: 'read', type: 'boolean', default: false },
                  { name: 'user_id', type: 'bigint' },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'notifications',
          new TableIndex({
              name: 'IDX_NOTIFICATION_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );

        await queryRunner.createForeignKey(
          'notifications',
          new TableForeignKey({
              columnNames: ['user_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'users',
              onDelete: 'CASCADE',
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable('notifications');
        const fk = table.foreignKeys.find(
          (fk) => fk.columnNames.indexOf('user_id') !== -1,
        );
        if (fk) {
            await queryRunner.dropForeignKey('notifications', fk);
        }
        await queryRunner.dropIndex('notifications', 'IDX_NOTIFICATION_FIELDS');
        await queryRunner.dropTable('notifications');
    }

}
