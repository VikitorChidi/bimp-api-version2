import { AbstractEntity } from "@common/base.entity";
import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";
import { AutoMap } from "@automapper/classes";
import {Product} from "@product-domain/product/entities/product.entity";
import {FileType} from "@common/enumerations/file_type.enum";
import {Investment} from "@investment-domain/investment/entities/investment.entity";

@Entity({ name: "files" })
export class File extends AbstractEntity{
  @AutoMap(() => String)
  @Column({ name: 'url', type: 'text', nullable: true })
  url: string;

  @AutoMap(() => String)
  @Column({ name: 'public_id', nullable: true, type: 'text' })
  publicId: string;

  @AutoMap(() => String)
  @Column({
    name: 'file_type',
    type: 'enum',
    enum: FileType,
    default: FileType.NOT_SPECIFIED,
  })
  fileType: FileType;

  @ManyToOne(() => Product, (product) => product.images, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'product_image_id' })
  productImage: Product;

  @ManyToOne(() => Product, (product) => product.documents, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'product_document_id' })
  productDocument: Product;

  @ManyToOne(() => Investment, (investment) => investment.images, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'investment_image_id' })
  investmentImage: Investment;

  @ManyToOne(() => Investment, (investment) => investment.documents, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'investment_document_id' })
  investmentDocument: Investment;
}
