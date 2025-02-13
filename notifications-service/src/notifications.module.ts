import { DynamicModule, Module, Provider } from '@nestjs/common';
import * as process from 'node:process';
import { SQSClient } from "@aws-sdk/client-sqs";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { NotificationsService } from "@src/notifications.service";

@Module({})
export class NotificationsModule {
  public static forRoot(): DynamicModule {
    const module = this.getModule();

    const clientProvider: Provider = {
      provide: 'SQS_CLIENT',
      useFactory: async (): Promise<SQSClient> => {
        return new SQSClient({
          region: process.env.AWS_REGION || 'us-east-1',
          endpoint: process.env.AWS_SQS_ENDPOINT || 'http://localhost:4566',
          credentials: {
            accessKeyId: process.env.AWS_ACCESS_KEY_ID || 'test',
            secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || 'test',
          },
        });
      },
    }

    const queueUrlProvider: Provider = {
      provide: 'SQS_QUEUE_URL',
      useValue: process.env.SQS_QUEUE_URL || 'http://sqs.us-east-1.localhost.localstack.cloud:4566/000000000000/test-queue',
    }

    module.imports = [
      ConfigModule.forRoot(),
    ]
    module.controllers = []
    module.providers = [
      NotificationsService,
      ConfigService,
      clientProvider,
      queueUrlProvider,
    ]

    return module;
  }

  public static forFeature(): DynamicModule {
    return this.getModule();
  }

  public static getModule(): DynamicModule {
    return {
      global: true,
      module: NotificationsModule,
      exports: [],
      imports: [],
      controllers: [],
      providers: [],
    };
  }
}

