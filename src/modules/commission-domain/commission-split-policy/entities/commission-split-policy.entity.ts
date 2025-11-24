import {Column, Entity} from "typeorm";
import {ScopeEntity} from "@common/scope.entity";

@Entity({name: 'commission_split_policies'})
export class CommissionSplitPolicy extends ScopeEntity {
    @Column({name: 'name', type: 'varchar'})
    name: string;

    @Column({name: 'split_rules', type: 'json'})
    splitRules: object; // Array of {realtor_type, percentage}
}
