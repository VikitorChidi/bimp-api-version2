import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateDocumentTemplateTable1754557500000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'document_templates',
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
                  { name: 'product_id', type: 'bigint' },
                  { name: 'event_type', type: 'varchar' },
                  { name: 'type', type: 'varchar' },
                  { name: 'name', type: 'varchar' },
                  { name: 'subject', type: 'varchar', isNullable: true },
                  { name: 'content', type: 'text', isNullable: true },
                  { name: 'storage_path', type: 'varchar', isNullable: true },
                  { name: 'template_version', type: 'int', default: 1 },
                  { name: 'file_id', type: 'bigint', isNullable: true },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'document_templates',
          new TableIndex({
              name: 'IDX_DOCUMENT_TEMPLATE_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );

        await queryRunner.createIndex(
          'document_templates',
          new TableIndex({
              name: 'IDX_DOCUMENT_TEMPLATE_TENANT_PRODUCT_EVENT',
              columnNames: ['tenant_id', 'product_id', 'event_type'],
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropIndex('document_templates', 'IDX_DOCUMENT_TEMPLATE_TENANT_PRODUCT_EVENT');
        await queryRunner.dropIndex('document_templates', 'IDX_DOCUMENT_TEMPLATE_FIELDS');
        await queryRunner.dropTable('document_templates');
    }

}
