import { Module } from '@nestjs/common';
import {ProductModule} from "./product/product.module";
import {SaleModule} from "./sale/sale.module";
import { PaymentPlanModule } from './payment-plan/payment-plan.module';
import { PaymentModule } from './payment/payment.module';
import { ProductPriceHistoryModule } from './product-price-history/product-price-history.module';
import { CommissionModule } from './commission/commission.module';

@Module({
    imports: [ProductModule, SaleModule, PaymentPlanModule, PaymentModule, ProductPriceHistoryModule, CommissionModule]
})
export class ProductDomainModule {}
