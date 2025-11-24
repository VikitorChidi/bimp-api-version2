import { MigrationInterface, QueryRunner, Table, TableIndex, TableForeignKey } from 'typeorm';

export class CreateGeneratedDocumentTable1754557600000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'generated_documents',
              columns: [
                  { name: 'id', type: 'bigint', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
                  { name: 'version', type: 'int', default: 1 },
                  { name: 'status', type: 'varchar' },
                  { name: 'created_at', type: 'timestamp', default: 'now()' },
                  { name: 'created_by', type: 'varchar' },
                  { name: 'updated_at', type: 'timestamp', default: 'now()' },
                  { name: 'updated_by', type: 'varchar', isNullable: true },
                  { name: 'deleted_at', type: 'timestamp', isNullable: true },
                  { name: 'document_template_id', type: 'bigint' },
                  { name: 'document_template_version', type: 'int' },
                  { name: 'tenant_id', type: 'bigint' },
                  { name: 'client_id', type: 'bigint' },
                  { name: 'storage_path', type: 'varchar' },
                  { name: 'file_id', type: 'bigint', isNullable: true },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'generated_documents',
          new TableIndex({
              name: 'IDX_GENERATED_DOCUMENT_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );

        await queryRunner.createIndex(
          'generated_documents',
          new TableIndex({
              name: 'IDX_GENERATED_DOCUMENT_TENANT_CLIENT',
              columnNames: ['tenant_id', 'client_id'],
          }),
        );

        await queryRunner.createForeignKey(
          'generated_documents',
          new TableForeignKey({
              columnNames: ['document_template_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'document_templates',
              onDelete: 'CASCADE',
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable('generated_documents');
        const fk = table.foreignKeys.find(
          (fk) => fk.columnNames.indexOf('document_template_id') !== -1,
        );
        if (fk) {
            await queryRunner.dropForeignKey('generated_documents', fk);
        }
        await queryRunner.dropIndex('generated_documents', 'IDX_GENERATED_DOCUMENT_TENANT_CLIENT');
        await queryRunner.dropIndex('generated_documents', 'IDX_GENERATED_DOCUMENT_FIELDS');
        await queryRunner.dropTable('generated_documents');
    }

}
