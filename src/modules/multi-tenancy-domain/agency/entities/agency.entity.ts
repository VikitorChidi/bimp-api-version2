import {AbstractEntity} from "@common/base.entity";
import {Column, Entity, JoinColumn, OneToOne, Unique} from "typeorm";
import {File} from "@storage/file/entities/file.entity";

@Entity({name: "entities"})
@Unique(['email', 'sub_domain'])
export class Agency extends AbstractEntity {
    @Column({ name: 'name', type: 'varchar' })
    name: string;

    @Column({ name: 'phone_number', type: 'varchar' })
    phoneNumber: string;

    @Column({ name: 'email', type: 'varchar', unique: true })
    email: string;

    @Column({ name: 'address', type: 'text', nullable: true })
    address: string;

    @Column({ name: 'website', type: 'varchar', nullable: true })
    website: string;

    @Column({ name: 'sub_domain', type: 'varchar', unique: true })
    subDomain: string;

    @OneToOne(() => File, { cascade: true, eager: true, nullable: true })
    @JoinColumn({ name: 'logo_file_id', referencedColumnName: 'id' })
    logo: File;

    @Column({ name: 'background_color', type: 'varchar', default: '#f5f5f5' })
    backgroundColor: string = "#f5f5f5";

    @Column({ name: 'text_color', type: 'varchar', default: '#333' })
    textColor: string = "#333"

    @Column({ name: 'button_color', type: 'varchar', default: '#007bff' })
    buttonColor: string = '#007bff'

    @Column({ name: 'verified', type: 'boolean', default: false })
    verified: boolean = false;
}
