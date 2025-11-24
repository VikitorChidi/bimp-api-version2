import { Injectable } from '@nestjs/common';
import { CreateProductPriceHistoryDto } from './dto/create-product-price-history.dto';
import { UpdateProductPriceHistoryDto } from './dto/update-product-price-history.dto';

@Injectable()
export class ProductPriceHistoryService {
  create(createProductPriceHistoryDto: CreateProductPriceHistoryDto) {
    return 'This action adds a new productPriceHistory';
  }

  findAll() {
    return `This action returns all productPriceHistory`;
  }

  findOne(id: number) {
    return `This action returns a #${id} productPriceHistory`;
  }

  update(id: number, updateProductPriceHistoryDto: UpdateProductPriceHistoryDto) {
    return `This action updates a #${id} productPriceHistory`;
  }

  remove(id: number) {
    return `This action removes a #${id} productPriceHistory`;
  }
}
