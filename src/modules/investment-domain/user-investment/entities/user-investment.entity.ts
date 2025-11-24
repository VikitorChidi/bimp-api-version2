import {Column, Entity, JoinColumn, ManyToOne} from "typeorm";
import {ScopeEntity} from "@common/scope.entity";
import {AutoMap} from "@automapper/classes";
import {UserInvestmentStatus} from "@common/enumerations/user_investment_status.enum";
import {User} from "@user-domain/user/entities/user.entity";
import {Investment} from "@investment-domain/investment/entities/investment.entity";

@Entity({name: 'user_investments'})
export class UserInvestment extends ScopeEntity {
    @ManyToOne(() => User, {nullable: false})
    @JoinColumn({name: 'user_id'})
    user: User;

    @ManyToOne(() => Investment, (investment) => investment.userInvestments)
    @JoinColumn({name: 'investment_id'})
    investment: Investment;

    @Column({name: 'quantity', type: 'int'})
    quantity: number;

    @Column({name: 'amount', type: 'decimal', precision: 10, scale: 2})
    amount: number;

    @Column({name: 'payout', type: 'decimal', precision: 10, scale: 2, nullable: true})
    payout: number;

    @Column({name: 'date_of_payout', type: 'timestamp', nullable: true})
    dateOfPayout: Date;

    @AutoMap(() => String)
    @Column({
        name: 'user_investment_status',
        type: 'enum',
        enum: UserInvestmentStatus,
        default: UserInvestmentStatus.RESERVED,
    })
    userInvestmentStatus: UserInvestmentStatus;
}
