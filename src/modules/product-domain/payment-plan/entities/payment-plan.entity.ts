import {Column, Entity, JoinColumn, ManyToOne, OneToMany} from "typeorm";
import {AbstractEntity} from "@common/base.entity";
import {Product} from "@product-domain/product/entities/product.entity";

@Entity({name: 'payment_plans'})
export class PaymentPlan extends AbstractEntity {
    @Column({name: 'land_size', type: 'int', nullable: true})
    landSize: number;

    @Column({name: 'duration', type: 'int'})
    duration: number; // Duration in months

    @Column({name: 'amount', type: 'decimal'})
    amount: number;

    @Column({name: 'description', type: 'varchar'})
    description: string;

    @ManyToOne(() => Product, (product) => product.paymentPlans)
    @JoinColumn({name: 'product_id'})
    product: Product;
}
