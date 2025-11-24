import {Column, Entity, JoinColumn, ManyToOne, OneToOne} from "typeorm";
import {ScopeEntity} from "@common/scope.entity";
import {DocumentTemplate} from "@document-domain/document-template/entities/document-template.entity";
import {User} from "@user-domain/user/entities/user.entity";
import {File} from "@storage/file/entities/file.entity";

@Entity({name: 'generated_documents'})
export class GeneratedDocument extends ScopeEntity {
    @ManyToOne(() => DocumentTemplate, (documentTemplate) => documentTemplate.generatedDocuments)
    @JoinColumn({name: 'document_template_id'})
    documentTemplate: DocumentTemplate;

    @Column({name: 'document_template_version', type: 'int'})
    documentTemplateVersion: number;

    @ManyToOne(() => User, {nullable: false})
    @JoinColumn({name: 'client_id'})
    client: User;

    @OneToOne(() => File, {cascade: true})
    @JoinColumn({name: 'generated_file_id'})
    generatedFile: File; // The generated document file
}
