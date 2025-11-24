import { config } from 'dotenv';

config();

export interface IOAuthConfig {
  google: {
    clientId: string;
    secret: string;
  };
}

export const oauthConfig = (): IOAuthConfig => ({
  google: {
    clientId: process.env.GOOGLE_OAUTH_CLIENT_ID,
    secret: process.env.GOOGLE_OAUTH_SECRET,
  },
});
