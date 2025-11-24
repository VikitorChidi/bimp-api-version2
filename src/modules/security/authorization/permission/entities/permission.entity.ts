import { Column, Entity, Unique } from 'typeorm';
import { AutoMap } from '@automapper/classes';
import { AbstractEntity } from '@common/base.entity';


@Entity({ name: 'permissions' })
@Unique(['name'])
export class Permission extends AbstractEntity {
  @AutoMap()
  @Column({ name: 'name' })
  name: string;

  @AutoMap()
  @Column({ name: 'description' })
  description: string;
}
