import { MigrationInterface, QueryRunner, Table, TableIndex, TableForeignKey } from 'typeorm';

export class CreateCommissionTable1754556100000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'commissions',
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
                  { name: 'realtor_id', type: 'bigint' },
                  { name: 'amount', type: 'decimal', precision: 15, scale: 2 },
                  { name: 'date', type: 'timestamp' },
                  { name: 'property_id', type: 'bigint' },
                  { name: 'payment_id', type: 'bigint' },
                  { name: 'commission_status', type: 'varchar', default: "'pending'" },
                  { name: 'realtor_type', type: 'varchar', default: "'direct'" },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'commissions',
          new TableIndex({
              name: 'IDX_COMMISSION_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );

        await queryRunner.createForeignKey(
          'commissions',
          new TableForeignKey({
              columnNames: ['realtor_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'users',
              onDelete: 'CASCADE',
          }),
        );

        await queryRunner.createForeignKey(
          'commissions',
          new TableForeignKey({
              columnNames: ['property_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'products',
              onDelete: 'CASCADE',
          }),
        );

        await queryRunner.createForeignKey(
          'commissions',
          new TableForeignKey({
              columnNames: ['payment_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'payments',
              onDelete: 'CASCADE',
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const commissionsTable = await queryRunner.getTable('commissions');
        const fks = commissionsTable.foreignKeys;
        for (const fk of fks) {
            await queryRunner.dropForeignKey('commissions', fk);
        }
        await queryRunner.dropIndex('commissions', 'IDX_COMMISSION_FIELDS');
        await queryRunner.dropTable('commissions');
    }

}
