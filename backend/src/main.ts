import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import type { NextFunction, Request, Response } from 'express';
import { AppModule } from './app.module.js';
import { AllExceptionsFilter } from './common/filters/http-exception.filter.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Cabeçalhos básicos de segurança, sem dependência extra
  app.getHttpAdapter().getInstance().disable('x-powered-by');
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    next();
  });

  // Parser de cookies para suportar autenticação via HttpOnly
  app.use(cookieParser());

  // Validação global de DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Filtro global de exceções — oculta stack traces em produção
  app.useGlobalFilters(new AllExceptionsFilter());

  // CORS para permitir requisições do frontend Next.js com credenciais
  // FRONTEND_URL aceita mais de um endereço separado por vírgula
  // (ex.: https://soberana-v2.vercel.app,http://localhost:3000)
  const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:3001')
    .split(',')
    .map((url) => url.trim().replace(/\/$/, ''))
    .filter(Boolean);

  app.enableCors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    credentials: true,
  });

  // Prefixo global para todas as rotas da API
  app.setGlobalPrefix('api');

  await app.listen(process.env.PORT ?? 3333);
  console.log(` Backend rodando em http://localhost:${process.env.PORT ?? 3333}/api`);
}
await bootstrap();