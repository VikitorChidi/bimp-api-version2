import {AbstractEntity} from "@common/base.entity";
import {AutoMap} from "@automapper/classes";
import {Column} from "typeorm";

export abstract class ScopeEntity extends AbstractEntity {
    @AutoMap(() => Number)
    @Column({ name: 'tenant_id', type: 'int' })
    tenantId: number;
}
