import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import type { INestApplication } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import type { NextFunction, Request, Response } from 'express';
import { AppModule } from '../src/app.module.js';
import { AllExceptionsFilter } from '../src/common/filters/http-exception.filter.js';

let cachedApp: INestApplication | null = null;

async function createServerlessApp(): Promise<INestApplication> {
  if (cachedApp) {
    return cachedApp;
  }
  const app = await NestFactory.create(AppModule);
  app.getHttpAdapter().getInstance().disable('x-powered-by');
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    next();
  });
  app.use(cookieParser());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new AllExceptionsFilter());
  const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:3001')
    .split(',')
    .map((url) => url.trim().replace(/\/$/, ''))
    .filter(Boolean);
  app.enableCors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    credentials: true,
  });
  app.setGlobalPrefix('api');
  await app.init();
  cachedApp = app;
  return app;
}

export default async function handler(req: Request, res: Response): Promise<void> {
  const app = await createServerlessApp();
  const instance = app.getHttpAdapter().getInstance();
  // Vercel rewrites / -> /api only route to this function; req.url stays "/",
  // but Nest routes live under the global "api" prefix, so normalize the root.
  if (req.url === '/' || req.url === '') {
    req.url = '/api';
  } else if (req.url?.startsWith('/?')) {
    req.url = `/api${req.url.slice(1)}`;
  }
  instance(req, res);
}
