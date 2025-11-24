import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { JwtPayload } from 'jsonwebtoken';
import { ExtractJwt, Strategy } from 'passport-jwt';

import { Profile } from '../../profile/entities/profile.entity';
import { ProfileService } from '../../profile/profile.service';
import { RedisService } from '@database/redis/redis.service';

interface JwtPayloadWithType extends JwtPayload {
  type?: string;
}

@Injectable()
export class AccessTokenStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(
    private readonly configService: ConfigService,
    private readonly profileService: ProfileService,
    private readonly redisService: RedisService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: configService.get<string>('jwtSecurity.publicKey'),
      algorithms: ['RS256'],
      issuer: configService.get<string>('jwtSecurity.issuer'),
      audience: configService.get<string>('jwtSecurity.audience'),
      passReqToCallback: true,
    });
  }

  async validate(request: any, payload: JwtPayloadWithType): Promise<Profile> {
    const { email, type } = payload;

    // Validate token type
    if (type !== 'access') {
      throw new UnauthorizedException('Invalid token type');
    }

    // Extract the actual token from the Authorization header
    const token = request.get('Authorization')?.replace('Bearer', '')?.trim();

    if (!token) {
      throw new UnauthorizedException('Access token not provided');
    }

    // Check if token exists in Redis (validates it hasn't expired or been revoked)
    const tokenMetadata = await this.redisService.getCacheKey(`token:access:${token}`);
    if (!tokenMetadata) {
      throw new UnauthorizedException('Access token has expired or been revoked');
    }

    // Verify token metadata matches the payload
    const metadata = JSON.parse(tokenMetadata);
    if (metadata.userId !== payload.sub) {
      throw new UnauthorizedException('Token metadata mismatch');
    }

    const profile = await this.profileService.findProfileByEmail(email);
    await this.profileService.checkProfileEligibility(profile);

    return profile;
  }
}
