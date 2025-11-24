import {Column, Entity} from "typeorm";
import {ScopeEntity} from "@common/scope.entity";
import {AutoMap} from "@automapper/classes";
import {RequestType} from "@common/enumerations/request_type.enum";
import {RequestStatus} from "@common/enumerations/request_status.enum";

@Entity({name: 'requests'})
export class Request extends ScopeEntity {
    @Column({name: 'client', type: 'json'})
    client: object; // {id, name}

    @AutoMap(() => String)
    @Column({
        name: 'request_type',
        type: 'enum',
        enum: RequestType,
        default: RequestType.OWNERSHIP,
    })
    requestType: RequestType;

    @Column({name: 'property', type: 'json'})
    property: object; // {id, name}

    @Column({name: 'description', type: 'text'})
    description: string;

    @Column({name: 'note', type: 'text', nullable: true})
    note: string; // Admin notes

    @AutoMap(() => String)
    @Column({
        name: 'request_status',
        type: 'enum',
        enum: RequestStatus,
        default: RequestStatus.PENDING,
    })
    requestStatus: RequestStatus;
}
