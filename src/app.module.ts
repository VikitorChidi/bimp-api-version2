import {classes} from "@automapper/classes";
import {AutomapperModule} from "@automapper/nestjs";
import {CacheModule} from "@nestjs/cache-manager";
import {Module} from "@nestjs/common";
import {ConfigModule, ConfigService} from "@nestjs/config";
import {APP_GUARD} from "@nestjs/core";
import {MulterModule} from "@nestjs/platform-express";
import {ScheduleModule} from "@nestjs/schedule";
import {TypeOrmModule} from "@nestjs/typeorm";
import {AcceptLanguageResolver, I18nModule, QueryResolver} from "nestjs-i18n";
import {ThrottlerGuard, ThrottlerModule} from "@nestjs/throttler";
import {AppController} from "./app.controller";
import {AppService} from "./app.service";
import configuration from "./config";

import {CommonModule} from "@common/common.module";
import {LoggerModule} from "@common/logger/logger.module";
import {AuthorizationModule} from "@security/authorization/authorization.module";
import {EventsModule} from "@events/events.module";

import {RedisModule} from "@database/redis/redis.module";
import {rateLimitConfig} from "@config/rate-limit.config";
import {ModulesModule} from "@modules/modules.module";


@Module({
  imports: [
    LoggerModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        ...configService.get<object>('database'),
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
    ScheduleModule.forRoot(),
    AutomapperModule.forRoot({
      strategyInitializer: classes(),
    }),
    I18nModule.forRoot({
      fallbackLanguage: 'en', // https://nestjs-i18n.com/quick-start
      loaderOptions: {
        path: './src/i18n/',
        watch: true,
      },
      resolvers: [
        { use: QueryResolver, options: ['lang'] },
        AcceptLanguageResolver,
      ],
    }),
    // MailerModule configuration removed to avoid CSS-inline dependency issues
    MulterModule.register({
      limits: {
        fileSize: 10 * 1024 * 1024, // 10MB
      },
    }),
    CacheModule.register({ isGlobal: true }),
    AuthorizationModule,
    CommonModule,

    EventsModule,
    RedisModule,
    ThrottlerModule.forRoot([{
      ttl: rateLimitConfig.global.ttl,
      limit: rateLimitConfig.global.limit,
    }]),
    ModulesModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {
}
