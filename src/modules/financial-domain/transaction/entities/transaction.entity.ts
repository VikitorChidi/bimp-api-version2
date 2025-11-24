import {ScopeEntity} from "@common/scope.entity";
import {Column, Entity, JoinColumn, ManyToOne} from "typeorm";
import {TransactionType} from "@common/enumerations/transaction_type.enum";
import {AutoMap} from "@automapper/classes";
import {Wallet} from "../../wallet/entities/wallet.entity";
import {User} from "@user-domain/user/entities/user.entity";

@Entity({name: 'transaction'})
export class Transaction extends ScopeEntity {
    @Column({name: 'amount', type: 'decimal', default: 0})
    amount: number = 0;

    @AutoMap(() => String)
    @Column({
        name: 'type',
        type: 'enum',
        enum: TransactionType,
        default: TransactionType.NOT_SPECIFIED,
    })
    type: TransactionType;

    @ManyToOne(() => Wallet, (wallet) => wallet.transactions, { nullable: true })
    @JoinColumn({ name: 'wallet_id' })
    wallet: Wallet;

    @ManyToOne(() => User, (user) => user.transactions, { nullable: true })
    @JoinColumn({ name: 'user_id' })
    user: User;
}
