import { MigrationInterface, QueryRunner, TableForeignKey } from 'typeorm';

export class CreateRoleProfileFk1754554044700 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        // Add a foreign key to the profile table.
        await queryRunner.createForeignKey(
          'profiles',
          new TableForeignKey({
              columnNames: ['role_id'],
              referencedColumnNames: ['id'],
              referencedTableName: 'roles',
              onDelete: 'CASCADE',
          }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
      const userTable = await queryRunner.getTable('profiles');
      const fk = userTable.foreignKeys.find(
        (fk) => fk.columnNames.indexOf('role_id') !== -1,
      );
      await queryRunner.dropForeignKey('profiles', fk);
    }

}
