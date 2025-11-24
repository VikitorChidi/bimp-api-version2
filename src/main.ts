import { Logger, ValidationPipe, VersioningType, RequestMethod } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from '@common/filters/http-exception.filter';

async function bootstrap() {
  // Set memory limits for production
  if (process.env.NODE_ENV === 'production') {
    process.setMaxListeners(0); // Remove listener limit warnings
  }

  const logger = new Logger('Application');

  // Optimize for production memory usage
  const app = await NestFactory.create(AppModule, {
    logger: process.env.NODE_ENV === 'production'
      ? ['error', 'warn'] // Reduced logging in production
      : ['error', 'warn', 'log', 'debug', 'verbose'],
    bufferLogs: true, // Buffer logs for better performance
    abortOnError: false // Don't abort on non-critical errors
  });

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.enableCors();
  app.setGlobalPrefix('api/', {
    exclude: [
      { path: 'api-docs', method: RequestMethod.ALL },
      { path: 'api-docs-json', method: RequestMethod.ALL },
      { path: '', method: RequestMethod.ALL }, // Root path
    ],
  });
  app.useGlobalFilters(new HttpExceptionFilter());

  app.enableVersioning({
    type: VersioningType.URI,
  });

  const configService = app.get(ConfigService);

  // Setup Swagger for all environments
  const swaggerConfig = new DocumentBuilder()
    .setTitle('BIMP API')
    .setDescription('BIMP V2 API Documentation')
    .setVersion('1.0.0')
    .setContact(
      'Support Team',
      '',
      'support@bimp.com',
    )
    .setLicense('MIT', 'https://opensource.org/licenses/MIT')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api-docs', app, document);

  app.getHttpAdapter().get('/api-docs-json', (req, res) => {
    res.json(document);
  });

  // CRITICAL: Get port from environment (Render sets this)
  const port = process.env.PORT || configService.get<string>('port') || 3800;

  // CRITICAL: Bind to 0.0.0.0 for Render
  await app.listen(port, '0.0.0.0');

  logger.log(`Application running on port ${port}`);
}

bootstrap().catch((error) => {
  const logger = new Logger('Bootstrap');
  logger.error('Error starting the application:', error);
  process.exit(1); // Exit on bootstrap failure
});
