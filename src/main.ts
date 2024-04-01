import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule } from '@nestjs/swagger';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import * as yaml from 'yaml';
import { AppModule } from './app.module';
import 'dotenv/config';
import { LoggerService } from './modules/logger/services/logger.service';
import { HttpExceptionFilter } from './filters/http-exception.filter';

const port = process.env.PORT || 4000;

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { logger: false });

  const logger = app.get(LoggerService);
  app.useLogger(logger);

  app.useGlobalFilters(new HttpExceptionFilter(logger));

  process.on('uncaughtException', (err) => {
    logger.error(err);

    process.exit(1);
  });

  process.on('unhandledRejection', (err) => {
    logger.error(err as Error);

    process.exit(1);
  });

  const file = await fs.readFile(
    path.join(__dirname, '../doc/api.yaml'),
    'utf8',
  );
  const swaggerDocument = yaml.parse(file);

  SwaggerModule.setup('api', app, swaggerDocument);

  app.useGlobalPipes(new ValidationPipe());

  await app.listen(port);

  console.log(`Application is running on ${port} port`);
}

void bootstrap();
