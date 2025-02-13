import { DynamicModule, Module, Provider } from '@nestjs/common';
import { Client } from 'pg';
import { DbService } from '@modules/db/services';

@Module({})
export class DbModule {
  public static forRoot(): DynamicModule {
    const module = this.getModule();

    const clientProvider: Provider = {
      provide: 'DATABASE_CLIENT',
      useFactory: async (): Promise<Client> => {
        const client = new Client({
          host: process.env.DB_HOST,
          port: Number(process.env.DB_PORT),
          user: process.env.DB_USER,
          password: process.env.DB_PASSWORD,
          database: process.env.DB_NAME,
        });

        await client.connect();

        return client;
      },
    }

    module.providers = [
      clientProvider,
      DbService,
    ]

    module.exports = [
      DbService,
    ];

    return module;
  }

  public static forFeature(): DynamicModule {
    return this.getModule();
  }

  public static getModule(): DynamicModule {
    return {
      global: true,
      module: DbModule,
      exports: [],
      imports: [],
      controllers: [],
      providers: [],
    };
  }
}
