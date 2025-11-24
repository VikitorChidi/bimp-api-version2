import {Column, Entity, JoinColumn, ManyToOne, OneToMany} from "typeorm";
import {ScopeEntity} from "@common/scope.entity";
import {AutoMap} from "@automapper/classes";
import {PaymentStatus} from "@common/enumerations/payment_status.enum";
import {PaymentSource} from "@common/enumerations/payment_source.enum";
import {User} from "@user-domain/user/entities/user.entity";
import {Product} from "@product-domain/product/entities/product.entity";
import {PaymentPlan} from "@product-domain/payment-plan/entities/payment-plan.entity";
import {Sale} from "@product-domain/sale/entities/sale.entity";
import {Commission} from "@product-domain/commission/entities/commission.entity";

@Entity({name: 'payments'})
export class Payment extends ScopeEntity {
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
        enum: PaymentSource.NOT_SPECIFIED,
    })
    source: PaymentSource;

    @ManyToOne(() => User, {nullable: false})
    @JoinColumn({name: 'user_id'})
    user: User;

    @ManyToOne(() => Product, (product) => product.payments)
    @JoinColumn({name: 'product_id'})
    product: Product;

    @ManyToOne(() => PaymentPlan, {nullable: false})
    @JoinColumn({name: 'plan_id'})
    plan: PaymentPlan;

    @ManyToOne(() => Sale, (sale) => sale.payments)
    @JoinColumn({name: 'sale_id'})
    sale: Sale;

    @OneToMany(() => Commission, (commission) => commission.payment)
    commissions: Commission[];
}
