import {Column, Entity, JoinColumn, OneToMany, OneToOne} from "typeorm";
import {ScopeEntity} from "@common/scope.entity";
import {AutoMap} from "@automapper/classes";
import {AssetType} from "@common/enumerations/asset_type.enum";
import {InvestmentStatus} from "@common/enumerations/investment_status.enum";
import {File} from "@storage/file/entities/file.entity";
import {UserInvestment} from "@investment-domain/user-investment/entities/user-investment.entity";

@Entity({name: 'investments'})
export class Investment extends ScopeEntity {
    @Column({name: 'name', type: 'varchar'})
    name: string;

    @Column({name: 'city', type: 'varchar'})
    city: string;

    @Column({name: 'location', type: 'varchar'})
    location: string;

    @AutoMap(() => String)
    @Column({
        name: 'asset_type',
        type: 'enum',
        enum: AssetType,
        default: AssetType.NOT_SPECIFIED,
    })
    assetType: AssetType;

    @Column({name: 'quantity', type: 'int'})
    quantity: number;

    @Column({name: 'available', type: 'int'})
    available: number;

    @Column({name: 'description', type: 'text'})
    description: string;

    @OneToMany(() => File, (file) => file.investmentImage, {cascade: true})
    images: File[];

    @OneToOne(() => File, {cascade: true, eager: true, nullable: true})
    @JoinColumn({name: 'featured_image_id', referencedColumnName: 'id'})
    featuredImage: File;

    @OneToMany(() => File, (file) => file.investmentDocument, {cascade: true})
    documents: File[];

    @Column({name: 'amenities', type: 'simple-array', nullable: true})
    amenities: string[];

    @Column({name: 'unit_price', type: 'decimal', default: 0})
    unitPrice: number = 0;

    @Column({name: 'tenor', type: 'int'})
    tenor: number; // Duration in months

    @Column({name: 'roi', type: 'decimal'})
    roi: number; // Return on Investment %

    @Column({name: 'tenor_date', type: 'timestamp'})
    tenorDate: Date; // Maturity date

    @AutoMap(() => String)
    @Column({
        name: 'investment_status',
        type: 'enum',
        enum: InvestmentStatus,
        default: InvestmentStatus.AVAILABLE,
    })
    investmentStatus: InvestmentStatus;

    @Column({name: 'listing_date', type: 'timestamp'})
    listingDate: Date;

    @OneToMany(() => UserInvestment, (userInvestment) => userInvestment.investment)
    userInvestments: UserInvestment[];
}
