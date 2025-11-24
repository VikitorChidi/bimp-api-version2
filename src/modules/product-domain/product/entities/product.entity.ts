import {ScopeEntity} from "@common/scope.entity";
import {Column, Entity, JoinColumn, OneToMany, OneToOne} from "typeorm";
import {File} from "@storage/file/entities/file.entity";
import {AutoMap} from "@automapper/classes";
import {ProductType} from "@common/enumerations/product_type.enum";
import {ProductStatus} from "@common/enumerations/product_status.enum";
import {PaymentPlan} from "@product-domain/payment-plan/entities/payment-plan.entity";
import {Sale} from "@product-domain/sale/entities/sale.entity";
import {Payment} from "@product-domain/payment/entities/payment.entity";
import {ProductPriceHistory} from "@product-domain/product-price-history/entities/product-price-history.entity";
import {Commission} from "@product-domain/commission/entities/commission.entity";

@Entity({name: 'products'})
export class Product extends ScopeEntity {
    @Column({ name: 'name', type: 'varchar' })
    name: string;

    @Column({ name: 'description', type: 'varchar' })
    description: string;

    @Column({ name: 'city', type: 'varchar' })
    city: string;

    @Column({ name: 'landmark', type: 'varchar' })
    landmark: string;

    @Column({ name: 'local_government', type: 'varchar' })
    localGovernment: string;

    @AutoMap(() => [File])
    @OneToMany(() => File, (file) => file.productImage, { cascade: true })
    images: File[];

    @OneToOne(() => File, { cascade: true, eager: true, nullable: true })
    @JoinColumn({ name: 'featured_image_id', referencedColumnName: 'id' })
    featuredImage: File;

    @AutoMap(() => [File])
    @OneToMany(() => File, (file) => file.productDocument, { cascade: true })
    documents: File[];

    @Column({ name: 'amenities', type: 'varchar' })
    amenities: string[];

    @Column({ name: 'cogs', type: 'varchar' })
    cogs: string;

    @Column({name: 'price', type: 'decimal', default: 0})
    price: number = 0;

    @AutoMap(() => String)
    @Column({
        name: 'product_type',
        type: 'enum',
        enum: ProductType,
        default: ProductType.LAND,
    })
    productType: ProductType;

    @Column({name: 'quantity', type: 'int', default: 0})
    quantity: number = 0;

    @Column({name: 'commission', type: 'decimal', default: 0})
    commission: number = 0;

    @Column({name: 'up_line_commission', type: 'decimal', default: 0})
    upLineCommission: number = 0;

    @Column({name: 'top_line_commission', type: 'decimal', default: 0})
    topLineCommission: number = 0;

    @AutoMap(() => String)
    @Column({
        name: 'product_status',
        type: 'enum',
        enum: ProductStatus,
        default: ProductStatus.NOT_SPECIFIED,
    })
    productStatus: ProductStatus;

    @Column({name: 'listing_date', type: 'timestamp'})
    listingDate: Date;

    @OneToMany(() => PaymentPlan, (paymentPlan) => paymentPlan.product)
    paymentPlans: PaymentPlan[];

    @OneToMany(() => Sale, (sale) => sale.product)
    sales: Sale[];

    @OneToMany(() => Payment, (payment) => payment.product)
    payments: Payment[];

    @OneToMany(() => ProductPriceHistory, (priceHistory) => priceHistory.product)
    priceHistories: ProductPriceHistory[];

    @OneToMany(() => Commission, (commission) => commission.property)
    commissions: Commission[];
}
