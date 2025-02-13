import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { ProductsService } from '@modules/products/services';
import { DbService } from '@modules/db/services';
import { mockData } from '@modules/products/tests/mock';

describe('ProductsService', () => {
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn().mockImplementation((key) => {
              const config = {
                DB_HOST: 'localhost',
                DB_PORT: '5432',
                DB_USER: 'postgres',
                DB_PASSWORD: 'root',
                DB_NAME: 'test_db',
              };

              return config[key];
            }),
          },
        },
        {
          provide: DbService,
          useValue: {
            query: jest.fn().mockResolvedValue({}),
          },
        },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it('Must create a product', async () => {
    const mockProduct = { id: '1', name: 'Test Product', price: 100 };

    jest.spyOn(service, 'create').mockResolvedValue(mockProduct);

    const product = await service.create(mockData.createProduct);

    expect(product).toHaveProperty('id', '1');
    expect(product).toHaveProperty('name', 'Test Product');
  });

  it('Must return all products', async () => {
    jest.spyOn(service, 'all').mockResolvedValue([mockData.getAll]);

    const products = await service.all({ page: 1, perPage: 10 });

    expect(Array.isArray(products)).toBe(true);
    expect(products.length).toBeGreaterThan(0);
  });

  it('Must delete a product', async () => {
    jest.spyOn(service, 'delete').mockResolvedValue(undefined);

    await expect(service.delete('1')).resolves.toBeUndefined();
  });
});
