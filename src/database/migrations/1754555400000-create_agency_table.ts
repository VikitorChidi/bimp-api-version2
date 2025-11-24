import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateAgencyTable1754555400000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'agencies',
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
                  { name: 'name', type: 'varchar' },
                  { name: 'phone_number', type: 'varchar' },
                  { name: 'email', type: 'varchar', isUnique: true },
                  { name: 'address', type: 'text', isNullable: true },
                  { name: 'website', type: 'varchar', isNullable: true },
                  { name: 'sub_domain', type: 'varchar', isUnique: true },
                  { name: 'logo', type: 'varchar', default: "''" },
                  { name: 'background_color', type: 'varchar', default: "'#f5f5f5'" },
                  { name: 'text_color', type: 'varchar', default: "'#333'" },
                  { name: 'button_color', type: 'varchar', default: "'#007bff'" },
                  { name: 'verified', type: 'boolean', default: false },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'agencies',
          new TableIndex({
              name: 'IDX_AGENCY_FIELDS',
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
        await queryRunner.dropIndex('agencies', 'IDX_AGENCY_FIELDS');
        await queryRunner.dropTable('agencies');
    }

}
