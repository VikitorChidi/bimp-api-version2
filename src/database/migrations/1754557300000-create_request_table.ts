import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateRequestTable1754557300000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'requests',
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
                  { name: 'client', type: 'jsonb' },
                  { name: 'request_type', type: 'varchar', default: "'ownership'" },
                  { name: 'property', type: 'jsonb' },
                  { name: 'description', type: 'text' },
                  { name: 'note', type: 'text', isNullable: true },
                  { name: 'request_status', type: 'varchar', default: "'pending'" },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'requests',
          new TableIndex({
              name: 'IDX_REQUEST_FIELDS',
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
        await queryRunner.dropIndex('requests', 'IDX_REQUEST_FIELDS');
        await queryRunner.dropTable('requests');
    }

}
