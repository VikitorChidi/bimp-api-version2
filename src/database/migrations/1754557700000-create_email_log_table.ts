import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateEmailLogTable1754557700000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'email_logs',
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
                  { name: 'client_id', type: 'bigint' },
                  { name: 'to', type: 'varchar' },
                  { name: 'cc', type: 'jsonb', isNullable: true },
                  { name: 'bcc', type: 'jsonb', isNullable: true },
                  { name: 'subject', type: 'varchar' },
                  { name: 'body', type: 'text' },
                  { name: 'attachments', type: 'jsonb', isNullable: true },
                  { name: 'email_status', type: 'varchar', default: "'pending'" },
                  { name: 'error', type: 'text', isNullable: true },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'email_logs',
          new TableIndex({
              name: 'IDX_EMAIL_LOG_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );

        await queryRunner.createIndex(
          'email_logs',
          new TableIndex({
              name: 'IDX_EMAIL_LOG_TENANT_CLIENT',
              columnNames: ['tenant_id', 'client_id'],
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropIndex('email_logs', 'IDX_EMAIL_LOG_TENANT_CLIENT');
        await queryRunner.dropIndex('email_logs', 'IDX_EMAIL_LOG_FIELDS');
        await queryRunner.dropTable('email_logs');
    }

}
