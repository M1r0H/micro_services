import { Inject, Injectable } from '@nestjs/common';
import { DbService } from '@modules/db/services';
import { CreateItemParams, GetAllParams, ProductInterface } from '@modules/products/types';

@Injectable()
export class ProductsService {
  @Inject(DbService)
  private readonly dbService: DbService;

  public all(params: GetAllParams): Promise<ProductInterface[]> {
    return this.dbService.find<ProductInterface>('products', params);
  }

  public one(id: string): Promise<ProductInterface | null> {
    return this.dbService.findOne<ProductInterface>('products', `id = ${id}`);
  }

  public create(body: CreateItemParams): Promise<ProductInterface> {
    return this.dbService.save<ProductInterface, CreateItemParams>('products', body);
  }

  public async delete(id: string): Promise<void> {
    await this.dbService.delete('products', `id = ${id}`);
  }
}
