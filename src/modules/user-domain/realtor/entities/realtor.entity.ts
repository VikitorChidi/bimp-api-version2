import {ScopeEntity} from "@common/scope.entity";
import {Column, Entity, JoinColumn, OneToOne} from "typeorm";
import {User} from "@security/user/entities/user.entity";

@Entity({name: "realtors"})
export class Realtor extends ScopeEntity {
    @OneToOne(() => User, { cascade: true, eager: true })
    @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
    user: User

    @Column({ name: 'referred', type: 'boolean', default: false })
    referred: boolean = false;

    @Column({ name: 'sold', type: 'boolean', default: false })
    sold: boolean = false;
}
