import { NestFactory } from '@nestjs/core';
import * as process from "node:process";
import { NotificationsModule } from "@src/notifications.module";

async function bootstrap() {
  const app = await NestFactory.create(NotificationsModule.forRoot());

  await app.listen(process.env.API_PORT || 3001);
}
bootstrap();
