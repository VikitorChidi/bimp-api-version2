import { MigrationInterface, QueryRunner, Table, TableIndex, TableForeignKey } from 'typeorm';

export class CreateAuthTable1754555100000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: 'auths',
              columns: [
                  { name: 'id', type: 'bigint', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
                  { name: 'version', type: 'int', default: 1 },
                  { name: 'status', type: 'varchar' },
                  { name: 'created_at', type: 'timestamp', default: 'now()' },
                  { name: 'created_by', type: 'varchar' },
                  { name: 'updated_at', type: 'timestamp', default: 'now()' },
                  { name: 'updated_by', type: 'varchar', isNullable: true },
                  { name: 'deleted_at', type: 'timestamp', isNullable: true },
                  { name: 'password_hash', type: 'varchar' },
                  { name: 'password_reset_date', type: 'timestamp', isNullable: true },
                  { name: 'failed_login_count', type: 'int', default: 0 },
                  { name: 'refresh_token', type: 'varchar', isNullable: true },
                  { name: 'last_login', type: 'timestamp', isNullable: true },
                  { name: 'last_google_sign_in', type: 'timestamp', isNullable: true },
                  { name: 'verified', type: 'boolean', default: false },
                  { name: 'verification_date', type: 'timestamp', isNullable: true },
                  { name: 'user_id', type: 'bigint', isUnique: true },
              ]
          }),
          true
        );

        await queryRunner.createIndex(
          'auths',
          new TableIndex({
              name: 'IDX_AUTH_FIELDS',
              columnNames: [
                  'id',
                  'status',
                  'created_at',
                  'updated_at',
              ],
          }),
        );

        await queryRunner.createForeignKey(
          'auths',
          new TableForeignKey({
              columnNames: ['user_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'users',
              onDelete: 'CASCADE',
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const authTable = await queryRunner.getTable('auths');
        const fk = authTable.foreignKeys.find(
          (fk) => fk.columnNames.indexOf('user_id') !== -1,
        );
        if (fk) {
            await queryRunner.dropForeignKey('auths', fk);
        }
        await queryRunner.dropIndex('auths', 'IDX_AUTH_FIELDS');
        await queryRunner.dropTable('auths');
    }

}
