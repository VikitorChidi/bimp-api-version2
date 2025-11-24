import {ScopeEntity} from "@common/scope.entity";
import {Column, Entity} from "typeorm";

@Entity({name: 'pending_users'})
export class PendingUser extends ScopeEntity {
    @Column({ name: 'ref', type: 'varchar', nullable: true })
    ref: string;
}
