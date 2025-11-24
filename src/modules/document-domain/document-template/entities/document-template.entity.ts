import {Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne} from "typeorm";
import {ScopeEntity} from "@common/scope.entity";
import {AutoMap} from "@automapper/classes";
import {DocumentTemplateType} from "@common/enumerations/document_template_type.enum";
import {Product} from "@product-domain/product/entities/product.entity";
import {File} from "@storage/file/entities/file.entity";
import {GeneratedDocument} from "@document-domain/generated-document/entities/generated-document.entity";

@Entity({name: 'document_templates'})
export class DocumentTemplate extends ScopeEntity {
    @ManyToOne(() => Product, {nullable: true})
    @JoinColumn({name: 'product_id'})
    product: Product;

    @Column({name: 'event_type', type: 'varchar'})
    eventType: string;

    @AutoMap(() => String)
    @Column({
        name: 'template_type',
        type: 'enum',
        enum: DocumentTemplateType,
        default: DocumentTemplateType.EMAIL,
    })
    templateType: DocumentTemplateType;

    @Column({name: 'name', type: 'varchar'})
    name: string;

    @Column({name: 'subject', type: 'varchar', nullable: true})
    subject: string; // For email templates

    @Column({name: 'content', type: 'text', nullable: true})
    content: string; // Email body template

    @OneToOne(() => File, {nullable: true, cascade: true})
    @JoinColumn({name: 'template_file_id'})
    templateFile: File; // PDF template file

    @OneToMany(() => GeneratedDocument, (generatedDocument) => generatedDocument.documentTemplate)
    generatedDocuments: GeneratedDocument[];
}
