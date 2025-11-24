import {Entity, JoinColumn, OneToOne} from "typeorm";
import {ScopeEntity} from "@common/scope.entity";
import {User} from "@user-domain/user/entities/user.entity";

@Entity({name: 'clients'})
export class Client extends ScopeEntity {
    @OneToOne(() => User, { cascade: true, eager: true })
    @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
    user: User
}
