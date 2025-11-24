import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ProductPriceHistoryService } from './product-price-history.service';
import { CreateProductPriceHistoryDto } from './dto/create-product-price-history.dto';
import { UpdateProductPriceHistoryDto } from './dto/update-product-price-history.dto';

@Controller('product-price-history')
export class ProductPriceHistoryController {
  constructor(private readonly productPriceHistoryService: ProductPriceHistoryService) {}

  @Post()
  create(@Body() createProductPriceHistoryDto: CreateProductPriceHistoryDto) {
    return this.productPriceHistoryService.create(createProductPriceHistoryDto);
  }

  @Get()
  findAll() {
    return this.productPriceHistoryService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productPriceHistoryService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductPriceHistoryDto: UpdateProductPriceHistoryDto) {
    return this.productPriceHistoryService.update(+id, updateProductPriceHistoryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productPriceHistoryService.remove(+id);
  }
}
