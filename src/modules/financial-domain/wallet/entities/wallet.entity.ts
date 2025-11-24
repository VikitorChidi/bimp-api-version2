import {ScopeEntity} from "@common/scope.entity";
import {Column, Entity, OneToMany} from "typeorm";
import {WalletType} from "@common/enumerations/wallet_type.enum";
import {AutoMap} from "@automapper/classes";
import {Transaction} from "../../transaction/entities/transaction.entity";

@Entity({name: 'wallet'})
export class Wallet extends ScopeEntity {
    @AutoMap(() => String)
    @Column({
        name: 'type',
        type: 'enum',
        enum: WalletType,
        default: WalletType.CLIENT,
    })
    type: WalletType;

    @Column({name: 'income', type: 'decimal', default: 0})
    income: number = 0;

    @Column({name: 'withdraw', type: 'decimal', default: 0})
    withdraw: number = 0;

    @Column({name: 'balance', type: 'decimal', default: 0})
    balance: number = 0;

    @OneToMany(() => Transaction, (transaction) => transaction.wallet)
    transactions: Transaction[];
}
