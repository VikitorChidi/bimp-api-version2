import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";
import { AbstractEntity } from "@common/base.entity";
import {User} from "@user-domain/user/entities/user.entity";

@Entity({ name: 'notifications' })
export class Notification extends AbstractEntity {
  @Column({ name: 'title', type: 'varchar' })
  title: string;

  @Column({ name: 'message', type: 'text' })
  message: string;

  @Column({
    name: 'read',
    nullable: false,
    type: 'boolean',
    default: false,
  })
  read: boolean;

  @ManyToOne(() => User, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id' })
  user: User;
}
