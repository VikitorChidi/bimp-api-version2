import {Column, Entity, JoinColumn, ManyToOne} from "typeorm";
import {AbstractEntity} from "@common/base.entity";
import {Payment} from "@product-domain/payment/entities/payment.entity";
import {CommissionableRealtor} from "@user-domain/commissionable-realtor/entities/commissionable-realtor.entity";
import {CommissionRule} from "@commission-domain/commission-rule/entities/commission-rule.entity";
import {CommissionPromotion} from "@commission-domain/commission-promotion/entities/commission-promotion.entity";

@Entity({name: 'commission_calculations'})
export class CommissionCalculation extends AbstractEntity {
    @ManyToOne(() => Payment, {nullable: false})
    @JoinColumn({name: 'payment_id'})
    payment: Payment;

    @ManyToOne(() => CommissionableRealtor, {nullable: false})
    @JoinColumn({name: 'realtor_id'})
    realtor: CommissionableRealtor;

    @Column({name: 'gross_commission_amount', type: 'decimal', precision: 10, scale: 2})
    grossCommissionAmount: number;

    @Column({name: 'net_commission_amount', type: 'decimal', precision: 10, scale: 2})
    netCommissionAmount: number;

    @ManyToOne(() => CommissionRule, {nullable: true})
    @JoinColumn({name: 'applied_rule_id'})
    appliedRule: CommissionRule;

    @ManyToOne(() => CommissionPromotion, {nullable: true})
    @JoinColumn({name: 'applied_promotion_id'})
    appliedPromotion: CommissionPromotion;

    @Column({name: 'calculation_snapshot', type: 'json'})
    calculationSnapshot: object;
}
