import { Module } from '@nestjs/common';
import { ProductsController } from '@modules/products/controllers';
import { ProductsService } from '@modules/products/services';
import { MetricsModule } from '@modules/metrics';
import { SqsModule } from '@modules/sqs';

@Module({
  imports: [
    MetricsModule.forFeature(),
    SqsModule.forFeature(),
  ],
  controllers: [ ProductsController ],
  providers: [ ProductsService ],
})
export class ProductsModule {
}
