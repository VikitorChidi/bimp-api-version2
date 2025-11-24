import {Column, Entity, JoinColumn, ManyToOne} from "typeorm";
import {ScopeEntity} from "@common/scope.entity";
import {AutoMap} from "@automapper/classes";
import {PaymentStatus} from "@common/enumerations/payment_status.enum";
import {PaymentSource} from "@common/enumerations/payment_source.enum";
import {User} from "@user-domain/user/entities/user.entity";

@Entity({name: 'investment_payments'})
export class InvestmentPayment extends ScopeEntity {
    @Column({name: 'receipt', type: 'varchar', nullable: true})
    receipt: string;

    @Column({name: 'reference', type: 'varchar', nullable: true})
    reference: string;

    @Column({name: 'amount', type: 'decimal'})
    amount: number;

    @Column({name: 'total_amount', type: 'decimal', default: 0})
    totalAmount: number = 0;

    @Column({name: 'instalment', type: 'int'})
    instalment: number;

    @Column({name: 'payment_date', type: 'timestamp'})
    paymentDate: Date;

    @Column({name: 'due_date', type: 'timestamp', nullable: true})
    dueDate: Date;

    @AutoMap(() => String)
    @Column({
        name: 'payment_status',
        type: 'enum',
        enum: PaymentStatus,
        default: PaymentStatus.PENDING,
    })
    paymentStatus: PaymentStatus;

    @AutoMap(() => String)
    @Column({
        name: 'source',
        type: 'enum',
        enum: PaymentSource,
        default: PaymentSource.NOT_SPECIFIED,
    })
    source: PaymentSource;

    @ManyToOne(() => User, {nullable: false})
    @JoinColumn({name: 'user_id'})
    user: User;
}
