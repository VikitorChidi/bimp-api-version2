import {Column, Entity, JoinColumn, ManyToOne, OneToMany} from "typeorm";
import {ScopeEntity} from "@common/scope.entity";
import {AutoMap} from "@automapper/classes";
import {CommissionRuleType} from "@common/enumerations/commission_rule_type.enum";
import {CommissionRealtorType} from "@common/enumerations/commission_realtor_type.enum";
import {Product} from "@product-domain/product/entities/product.entity";

@Entity({name: 'commission_rules'})
export class CommissionRule extends ScopeEntity {
    @Column({name: 'name', type: 'varchar'})
    name: string;

    @Column({name: 'product_category', type: 'varchar', nullable: true})
    productCategory: string;

    @ManyToOne(() => Product, {nullable: true})
    @JoinColumn({name: 'product_id'})
    product: Product;

    @AutoMap(() => String)
    @Column({
        name: 'realtor_type',
        type: 'enum',
        enum: CommissionRealtorType,
        default: CommissionRealtorType.DIRECT,
    })
    realtorType: CommissionRealtorType;

    @AutoMap(() => String)
    @Column({
        name: 'rule_type',
        type: 'enum',
        enum: CommissionRuleType,
        default: CommissionRuleType.PERCENTAGE,
    })
    ruleType: CommissionRuleType;

    @Column({name: 'value', type: 'decimal', precision: 10, scale: 2})
    value: number;

    @Column({name: 'start_date', type: 'timestamp'})
    startDate: Date;

    @Column({name: 'end_date', type: 'timestamp', nullable: true})
    endDate: Date;
}
