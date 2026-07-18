import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global prefix so every route lives under /api (e.g. /api/artworks)
  app.setGlobalPrefix('api');

  // Strip unknown properties and coerce types on incoming DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  const corsOrigin = process.env.CORS_ORIGIN?.split(',') ?? 'http://localhost:5173';
  app.enableCors({ origin: corsOrigin });

  const port = process.env.PORT ? Number(process.env.PORT) : 4000;
  await app.listen(port);
  // eslint-disable-next-line no-console
  console.log(`LUMEN API running on http://localhost:${port}/api`);
}
bootstrap();
