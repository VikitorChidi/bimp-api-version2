import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateFilesTable1754555300000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'files',
              columns: [
                  { name: 'id', type: 'bigint', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
                  { name: 'version', type: 'int', default: 1 },
                  { name: 'status', type: 'varchar' },
                  { name: 'created_at', type: 'timestamp', default: 'now()' },
                  { name: 'created_by', type: 'varchar' },
                  { name: 'updated_at', type: 'timestamp', default: 'now()' },
                  { name: 'updated_by', type: 'varchar', isNullable: true },
                  { name: 'deleted_at', type: 'timestamp', isNullable: true },
                  { name: 'url', type: 'text', isNullable: true },
                  { name: 'public_id', type: 'text', isNullable: true },
                  { name: 'file_type', type: 'varchar', default: "'not_specified'" },
                  { name: 'product_image_id', type: 'bigint', isNullable: true },
                  { name: 'product_document_id', type: 'bigint', isNullable: true },
                  { name: 'investment_image_id', type: 'bigint', isNullable: true },
                  { name: 'investment_document_id', type: 'bigint', isNullable: true },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'files',
          new TableIndex({
              name: 'IDX_FILE_FIELDS',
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
        await queryRunner.dropIndex('files', 'IDX_FILE_FIELDS');
        await queryRunner.dropTable('files');
    }

}
