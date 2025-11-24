import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateScheduleTable1754557200000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'schedules',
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
                  { name: 'title', type: 'varchar' },
                  { name: 'date', type: 'timestamp' },
                  { name: 'end_date', type: 'timestamp' },
                  { name: 'duration', type: 'int' },
                  { name: 'time', type: 'varchar' },
                  { name: 'reminder_date', type: 'timestamp' },
                  { name: 'reminder_time', type: 'varchar' },
                  { name: 'description', type: 'text' },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'schedules',
          new TableIndex({
              name: 'IDX_SCHEDULE_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropIndex('schedules', 'IDX_SCHEDULE_FIELDS');
        await queryRunner.dropTable('schedules');
    }

}
