import { config } from 'dotenv';
import { dbConfig } from './database';
import { PostgresConnectionOptions } from 'typeorm/driver/postgres/PostgresConnectionOptions';
import { IMailerConfig, mailerConfig } from '@config/mail';
import { IOAuthConfig, oauthConfig } from '@config/oauth';
import { IRedisConfig, redisConfig } from '@config/redis';
import { cloudinaryConfig, gcsConfig, IStorageOptions, s3Config } from '@config/storage';
import { IOnesignalConfig, onesignalConfig } from '@config/one-signal';
import { IPremblyConfig, premblyConfig } from '@config/prembly';
import { GoogleRecaptchaModuleOptions } from '@nestlab/google-recaptcha';
import { recaptchaConfig } from '@config/recaptcha';
import { JwtSecurityConfig, jwtSecurityConfig } from '@config/jwt-security.config';



config();
interface iConfig {
  baseUrl: string;
  database: PostgresConnectionOptions;
  env: string;
  keys: {
    resendApiKey?: string;
    paystackSecret?: string;
    paystackCallbackUrl?: string;
  };
  jwtSecurity: JwtSecurityConfig;
  mails: IMailerConfig;
  oauth: IOAuthConfig;
  port: number;
  redis: IRedisConfig;
  storage: IStorageOptions;
  onesignal: IOnesignalConfig;
  prembly: IPremblyConfig;
  recaptcha: GoogleRecaptchaModuleOptions;

}

export default (): Partial<iConfig> => ({
  baseUrl: process.env.APP_BASE_URL || 'http://localhost',
  database: dbConfig(),
  env: process.env.NODE_ENV || 'development',
  keys: {
    resendApiKey: process.env.RESEND_API_KEY,
    paystackSecret: process.env.PAYSTACK_SECRET,
    paystackCallbackUrl: process.env.PAYSTACK_CALL_BACK_URL,
  },
  jwtSecurity: jwtSecurityConfig(),
  mails: mailerConfig(),
  oauth: oauthConfig(),
  port: parseInt(process.env.PORT, 10) || 3080,
  redis: redisConfig(),
  storage: {
    s3: s3Config(),
    gcs: gcsConfig(),
    cloudinary: cloudinaryConfig(),
  },
  onesignal: onesignalConfig(),
  prembly: premblyConfig(),
  recaptcha: recaptchaConfig(),
});
