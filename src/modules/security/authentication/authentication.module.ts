import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { HttpModule } from '@nestjs/axios';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';

import { LoggerModule } from '@common/logger/logger.module';

import { AuthenticationController } from './authentication.controller';
import { AuthenticationService } from './authentication.service';
import { AccessTokenStrategy } from './strategy/access-token.strategy';
import { RefreshTokenStrategy } from './strategy/refresh-token.stategy';
import { GoogleStrategy } from './strategy/google.strategy';

import { Role } from '../authorization/role/entities/role.entity';
import { Permission } from '../authorization/permission/entities/permission.entity';

import { IntegrationModule } from '@integration/integration.module';
import { NotificationModule } from '@notification/notification.module';

import { Profile } from '../profile/entities/profile.entity';
import { ProfileModule } from '../profile/profile.module';
import { StaffModule } from '../staff/staff.module';
import { CustomerModule } from '@core/customer/customer.module';
import { RedisModule } from '@database/redis/redis.module';

@Module({
  controllers: [AuthenticationController],
  providers: [AuthenticationService, AccessTokenStrategy, RefreshTokenStrategy, GoogleStrategy],
  imports: [
    HttpModule,
    IntegrationModule,
    LoggerModule,
    NotificationModule,
    PassportModule,
    ProfileModule,
    StaffModule,
    CustomerModule,
    RedisModule,
    TypeOrmModule.forFeature([Profile, Role, Permission]),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        privateKey: configService.get<string>('jwtSecurity.privateKey'),
        publicKey: configService.get<string>('jwtSecurity.publicKey'),
        signOptions: {
          algorithm: 'RS256',
          issuer: configService.get<string>('jwtSecurity.issuer'),
          audience: configService.get<string>('jwtSecurity.audience'),
        },
        verifyOptions: {
          algorithms: ['RS256'],
          issuer: configService.get<string>('jwtSecurity.issuer'),
          audience: configService.get<string>('jwtSecurity.audience'),
        },
      }),
      inject: [ConfigService],
    }),
    EventEmitterModule.forRoot(),
  ],
  exports: [AuthenticationService],
})
export class AuthenticationModule {}
