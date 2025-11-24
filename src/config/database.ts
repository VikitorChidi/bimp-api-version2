import { config } from 'dotenv';
import { Logger } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { PostgresConnectionOptions } from 'typeorm/driver/postgres/PostgresConnectionOptions';
import { AbstractEntitySubscriber } from '@events/subscriber/abstract-entity-subscriber';
import migrations from '@database/migrations';

config({ path: '.env' });

export const dbConfig = (): PostgresConnectionOptions => ({
  type: 'postgres',
  host: process.env.PG_HOST,
  port: parseInt(process.env.PG_PORT, 10) || 5432,
  url: `postgres://${process.env.PG_USERNAME}:${process.env.PG_PASSWORD}@${process.env.PG_HOST}:${process.env.PG_PORT}/${process.env.PG_DATABASE}`,
  username: process.env.PG_USERNAME,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABASE,
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  subscribers: [AbstractEntitySubscriber],
  synchronize: false,
  dropSchema: false,
  migrationsRun: false,
  logging: process.env.NODE_ENV === 'development',
  migrations,
  // Environment-based SSL configuration
  ssl: process.env.NODE_ENV === 'production' ? {
    rejectUnauthorized: false
  } : false,
  // PostgreSQL specific SSL settings and connection pooling
  extra: process.env.NODE_ENV === 'production' ? {
    ssl: {
      require: true,
      rejectUnauthorized: false
    },
    // Connection pooling for production
    max: 10, // Maximum number of connections
    min: 2,  // Minimum number of connections
    acquireTimeoutMillis: 30000,
    createTimeoutMillis: 30000,
    destroyTimeoutMillis: 5000,
    idleTimeoutMillis: 30000,
    reapIntervalMillis: 1000,
    createRetryIntervalMillis: 200,
  } : {},
});

if (process.env.NODE_ENV === 'development') {
  Logger.debug(dbConfig());
}

export const AppDataSource = new DataSource(dbConfig());
