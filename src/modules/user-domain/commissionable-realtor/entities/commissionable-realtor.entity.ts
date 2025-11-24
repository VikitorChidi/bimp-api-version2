import {Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne} from "typeorm";
import {RealtorType} from "@common/enumerations/realtor_type.enum";
import {AbstractEntity} from "@common/base.entity";
import {AutoMap} from "@automapper/classes";
import {User} from "@user-domain/user/entities/user.entity";

@Entity({name: 'commissionable_realtors'})
export class CommissionableRealtor extends AbstractEntity {
    @OneToOne(() => User, (user) => user.commissionableRealtor)
    @JoinColumn({ name: 'user_id' })
    user: User;

    @ManyToOne(() => CommissionableRealtor, (realtor) => realtor.children, { nullable: true })
    @JoinColumn({ name: 'parent_id' })
    parent: CommissionableRealtor; // Upline realtor in hierarchy

    @OneToMany(() => CommissionableRealtor, (realtor) => realtor.parent)
    children: CommissionableRealtor[]; // Downline realtors

    @AutoMap(() => String)
    @Column({
        name: 'realtor_type',
        type: 'enum',
        enum: RealtorType,
        default: RealtorType.STANDARD,
    })
    realtorType: RealtorType;
}
