import {ScopeEntity} from "@common/scope.entity";
import {Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, Unique} from "typeorm";
import {AutoMap} from "@automapper/classes";
import { File } from "@storage/file/entities/file.entity";
import {UserRole} from "@common/enumerations/user_role.enum";
import {State} from "@common/enumerations/state.enum";
import {Wallet} from "@financial-domain/wallet/entities/wallet.entity";
import {Transaction} from "@financial-domain/transaction/entities/transaction.entity";
import {CommissionableRealtor} from "@user-domain/commissionable-realtor/entities/commissionable-realtor.entity";
import {Auth} from "@security/authentication/entities/auth.entity";

@Entity({ name: "users" })
@Unique(['email'])
export class User extends ScopeEntity {
    @Column({ name: 'first_name', type: 'varchar' })
    firstName: string;

    @Column({ name: 'last_name', type: 'varchar'})
    lastName: string;

    @Column({ name: 'email', type: 'varchar', unique: true })
    email: string;

    @OneToOne(() => File, { cascade: true, eager: true })
    @JoinColumn({ name: 'file_id', referencedColumnName: 'id' })
    profileImage: File;

    @Column({ name: 'phone_number', type: 'varchar'})
    phoneNumber: string;

    @AutoMap(() => String)
    @Column({
        name: 'role',
        type: 'enum',
        enum: UserRole,
        default: UserRole.CLIENT,
    })
    role: UserRole;

    @Column({name: 'nationality', type: 'varchar'})
    nationality: string;

    @AutoMap(() => String)
    @Column({
        name: 'state',
        type: 'enum',
        enum: State,
        default: State.NOT_SPECIFIED,
    })
    state: State;

    @Column({ name: 'on_boarding_token', type: 'varchar' })
    onBoardingToken: string;

    @Column({ name: 'verified', type: 'boolean', default: false })
    verified: boolean = false;

    @Column({ name: 'owner', type: 'boolean', default: false })
    owner: boolean = false;

    @Column({ name: 'on_boarded', type: 'boolean', default: false })
    onBoarded: boolean = false;

    @ManyToOne(() => User, (user) => user.referrals, { nullable: true })
    @JoinColumn({ name: 'referred_by_id' })
    referredBy: User; // The user who referred this user (ManyToOne - each user has at most one referrer)

    @OneToMany(() => User, (user) => user.referredBy)
    referrals: User[]; // Users that this user has referred (OneToMany - a user can refer many users)

    @OneToOne(() => Wallet, {nullable: true})
    @JoinColumn({ name: 'wallet_id' })
    wallet: Wallet;

    @OneToMany(() => Transaction, (transaction) => transaction.user)
    transactions: Transaction[];

    @OneToOne(() => CommissionableRealtor, (commissionableRealtor) => commissionableRealtor.user)
    commissionableRealtor: CommissionableRealtor;

    @OneToOne(() => Auth, (auth) => auth.user)
    auth: Auth;
}
