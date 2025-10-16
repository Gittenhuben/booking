import { NestFactory } from '@nestjs/core';
import { ValidationPipe, LogLevel } from '@nestjs/common';
import { AppModule } from './app.module';
import { configProvider, AppConfig } from './app.config.provider';

async function bootstrap(appConfig: AppConfig) {
  const logLevels = appConfig.logLevels as LogLevel[];
  const app = await NestFactory.create(AppModule, {
    logger: logLevels
  });
  app.useGlobalPipes(new ValidationPipe({ transform: true }));
  app.setGlobalPrefix('api');
  app.enableCors();

  const port = appConfig.port;
  await app.listen(port, () => console.log(`Server Started, Port: ${port}`));
}
bootstrap(configProvider.useValue);
