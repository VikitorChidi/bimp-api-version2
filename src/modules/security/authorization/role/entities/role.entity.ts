import { Column, Entity, JoinTable, ManyToMany, Unique } from 'typeorm';
import { AutoMap } from '@automapper/classes';
import { Permission } from '../../permission/entities/permission.entity';
import { AbstractEntity } from '@common/base.entity';


@Entity({ name: 'roles' })
@Unique(['name'])
export class Role extends AbstractEntity {
  @AutoMap(() => String)
  @Column({ name: 'name' })
  name: string;

  @AutoMap(() => String)
  @Column({ name: 'description' })
  description: string;

  @ManyToMany(() => Permission, {
    eager: true,
  })
  @JoinTable({
    name: 'role_permission',
    joinColumn: { name: 'role_id' },
    inverseJoinColumn: { name: 'permission_id' },
  })
  permissions: Array<Permission>;
}
