import {Column, Entity, JoinColumn, ManyToOne} from "typeorm";
import {AbstractEntity} from "@common/base.entity";
import {Product} from "@product-domain/product/entities/product.entity";

@Entity({name: 'product_price_histories'})
export class ProductPriceHistory extends AbstractEntity {
    @Column({name: 'year', type: 'int'})
    year: number;

    @Column({name: 'amount', type: 'decimal'})
    amount: number;

    @ManyToOne(() => Product, (product) => product.priceHistories)
    @JoinColumn({name: 'product_id'})
    product: Product;
}
