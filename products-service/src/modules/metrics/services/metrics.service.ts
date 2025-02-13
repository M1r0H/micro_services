import { Inject, Injectable } from '@nestjs/common';
import * as client from 'prom-client';
import { Counter } from 'prom-client';

@Injectable()
export class MetricsService {
  @Inject('CREATED_PRODUCTS_COUNTER')
  private readonly createdProductsCounter: Counter;

  @Inject('DELETED_PRODUCTS_COUNTER')
  private readonly deletedProductsCounter: Counter;

  @Inject('METRICS_CLIENT')
  private readonly client: typeof client;

  public incrementCreatedProducts(): void {
    this.createdProductsCounter.inc();
  }

  public incrementDeletedProducts(): void {
    this.deletedProductsCounter.inc();
  }

  public async getMetrics(): Promise<string> {
    return this.client.register.metrics();
  }
}
