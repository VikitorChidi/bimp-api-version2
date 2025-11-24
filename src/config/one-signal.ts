import { config } from 'dotenv';

config();

export interface IOnesignalConfig {
  appId?: string;
  apiKey?: string;
}

export const onesignalConfig = (): IOnesignalConfig => ({
  appId: process.env.ONESIGNAL_APP_ID,
  apiKey: process.env.ONESIGNAL_REST_API_KEY,
});
