import {Column, Entity, JoinColumn, ManyToOne, OneToMany} from "typeorm";
import {ScopeEntity} from "@common/scope.entity";
import {AutoMap} from "@automapper/classes";
import {PaymentType} from "@common/enumerations/payment_type.enum";
import {Product} from "@product-domain/product/entities/product.entity";
import {PaymentPlan} from "@product-domain/payment-plan/entities/payment-plan.entity";
import {User} from "@user-domain/user/entities/user.entity";
import {Payment} from "@product-domain/payment/entities/payment.entity";

@Entity({name: 'sales'})
export class Sale extends ScopeEntity {
    @ManyToOne(() => Product, (product) => product.sales)
    @JoinColumn({name: 'product_id'})
    product: Product;

    @ManyToOne(() => PaymentPlan, {nullable: false})
    @JoinColumn({name: 'plan_id'})
    plan: PaymentPlan;

    @ManyToOne(() => User, {nullable: false})
    @JoinColumn({name: 'buyer_id'})
    buyer: User;

    @ManyToOne(() => User, {nullable: true})
    @JoinColumn({name: 'realtor_id'})
    realtor: User;

    @AutoMap(() => String)
    @Column({
        name: 'payment_type',
        type: 'enum',
        enum: PaymentType,
        default: PaymentType.FULL,
    })
    paymentType: PaymentType;

    @Column({name: 'amount', type: 'decimal'})
    amount: number;

    @Column({name: 'default', type: 'varchar', nullable: true})
    default: string;

    @Column({name: 'instalment_count', type: 'int'})
    instalmentCount: number;

    @OneToMany(() => Payment, (payment) => payment.sale)
    payments: Payment[];
}
