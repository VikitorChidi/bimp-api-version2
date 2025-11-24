import {Column, Entity, JoinColumn, ManyToOne} from "typeorm";
import {ScopeEntity} from "@common/scope.entity";
import {AutoMap} from "@automapper/classes";
import {CommissionStatus} from "@common/enumerations/commission_status.enum";
import {User} from "@user-domain/user/entities/user.entity";
import {Product} from "@product-domain/product/entities/product.entity";
import {Payment} from "@product-domain/payment/entities/payment.entity";

@Entity({name: 'commissions'})
export class Commission extends ScopeEntity {
    @ManyToOne(() => User, {nullable: false})
    @JoinColumn({name: 'realtor_id'})
    realtor: User;

    @Column({name: 'amount', type: 'varchar'})
    amount: string;

    @Column({name: 'date', type: 'timestamp'})
    date: Date;

    @ManyToOne(() => Product, (product) => product.commissions)
    @JoinColumn({name: 'property_id'})
    property: Product;

    @ManyToOne(() => Payment, (payment) => payment.commissions)
    @JoinColumn({name: 'payment_id'})
    payment: Payment;

    @AutoMap(() => String)
    @Column({
        name: 'commission_status',
        type: 'enum',
        enum: CommissionStatus,
        default: CommissionStatus.PENDING,
    })
    commissionStatus: CommissionStatus;
}
