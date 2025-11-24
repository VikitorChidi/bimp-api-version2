import { MigrationInterface, QueryRunner, Table, TableIndex, TableUnique } from 'typeorm';

/*
    This file was created with the following cli command:
    npm run typeorm:create-migration --name=create_user

    Find a list of all migration methods and usages at:
    https://typeorm.io/migrations
*/
export class CreateUserTable1739614413538 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'users',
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
          { name: 'first_name', type: 'varchar' },
          { name: 'last_name', type: 'varchar' },
          { name: 'email', type: 'varchar' },
          { name: 'phone_number', type: 'varchar' },
          { name: 'role', type: 'varchar', default: "'client'" },
          { name: 'nationality', type: 'varchar' },
          { name: 'state', type: 'varchar', default: "'not_specified'" },
          { name: 'on_boarding_token', type: 'varchar' },
          { name: 'verified', type: 'boolean', default: false },
          { name: 'owner', type: 'boolean', default: false },
          { name: 'on_boarded', type: 'boolean', default: false },
          { name: 'referred_by_id', type: 'bigint', isNullable: true },
          { name: 'wallet_id', type: 'bigint', isNullable: true },
          { name: 'file_id', type: 'bigint', isNullable: true },
        ],
      }),
      true,
    );

    await queryRunner.createIndex(
      'users',
      new TableIndex({
        name: 'IDX_USER_FIELDS',
        columnNames: [
          'id',
          'status',
          'created_at',
          'updated_at',
        ],
      }),
    );

    await queryRunner.createUniqueConstraint(
      'users',
      new TableUnique({
        name: 'UQ_USER_EMAIL_TENANT',
        columnNames: ['email', 'tenant_id'],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropUniqueConstraint('users', 'UQ_USER_EMAIL_TENANT');
    await queryRunner.dropIndex('users', 'IDX_USER_FIELDS');
    await queryRunner.dropTable('users');
  }
}
