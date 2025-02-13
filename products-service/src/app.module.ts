import { Module, ValidationPipe } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_PIPE } from '@nestjs/core';
import { MetricsModule } from '@modules/metrics';
import { ProductsModule } from '@modules/products';
import { DbModule } from '@modules/db';
import { SqsModule } from '@modules/sqs';

@Module({
  imports: [
    DbModule.forRoot(),
    ConfigModule.forRoot(),
    MetricsModule.forRoot(),
    SqsModule.forRoot(),
    ProductsModule,
  ],
  providers: [
    {
      provide: APP_PIPE,
      useClass: ValidationPipe,
    },
  ],
})
export class AppModule {
}
