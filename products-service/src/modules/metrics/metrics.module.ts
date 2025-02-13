import { DynamicModule, Module } from '@nestjs/common';
import * as client from 'prom-client'
import { MetricsController } from '@modules/metrics/controllers';
import { MetricsService } from '@modules/metrics/services';

@Module({})
export class MetricsModule {
  public static forRoot(): DynamicModule {
    const module = this.getModule();
    const createdProductsCounter = new client.Counter({
      name: 'created_products_total',
      help: 'Total number of created products',
    });

    const deletedProductsCounter = new client.Counter({
      name: 'deleted_products_total',
      help: 'Total number of deleted products',
    });

    client.register.registerMetric(createdProductsCounter);
    client.register.registerMetric(deletedProductsCounter);

    module.controllers = [ MetricsController ];

    module.providers = [
      {
        provide: 'METRICS_CLIENT',
        useValue: client,
      },
      {
        provide: 'CREATED_PRODUCTS_COUNTER',
        useValue: createdProductsCounter,
      },
      {
        provide: 'DELETED_PRODUCTS_COUNTER',
        useValue: deletedProductsCounter,
      },
      MetricsService,
    ];

    module.exports = [
      MetricsService,
    ];

    return module;
  }

  public static forFeature(): DynamicModule {
    return this.getModule();
  }

  public static getModule(): DynamicModule {
    return {
      global: true,
      module: MetricsModule,
      exports: [],
      imports: [],
      controllers: [],
      providers: [],
    };
  }
}
