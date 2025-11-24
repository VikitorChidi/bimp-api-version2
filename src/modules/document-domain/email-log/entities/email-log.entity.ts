import {Column, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne} from "typeorm";
import {ScopeEntity} from "@common/scope.entity";
import {AutoMap} from "@automapper/classes";
import {EmailStatus} from "@common/enumerations/email_status.enum";
import {GeneratedDocument} from "@document-domain/generated-document/entities/generated-document.entity";
import {Client} from "@user-domain/client/entities/client.entity";

@Entity({name: 'email_logs'})
export class EmailLog extends ScopeEntity {
    @ManyToOne(() => Client, {nullable: false})
    @JoinColumn({name: 'client_id'})
    client: Client;

    @Column({name: 'to', type: 'varchar'})
    to: string;

    @Column({name: 'cc', type: 'simple-array', nullable: true})
    cc: string[];

    @Column({name: 'bcc', type: 'simple-array', nullable: true})
    bcc: string[];

    @Column({name: 'subject', type: 'varchar'})
    subject: string;

    @Column({name: 'body', type: 'text'})
    body: string;

    @ManyToMany(() => GeneratedDocument)
    @JoinTable({
        name: 'email_log_attachments',
        joinColumn: {name: 'email_log_id', referencedColumnName: 'id'},
        inverseJoinColumn: {name: 'generated_document_id', referencedColumnName: 'id'},
    })
    attachments: GeneratedDocument[];

    @AutoMap(() => String)
    @Column({
        name: 'email_status',
        type: 'enum',
        enum: EmailStatus,
        default: EmailStatus.PENDING,
    })
    emailStatus: EmailStatus;

    @Column({name: 'error', type: 'text', nullable: true})
    error: string;
}
