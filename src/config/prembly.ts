import { config } from 'dotenv';

config();

export interface IPremblyConfig {
  appId?: string;
  apiKey?: string;
}

export const premblyConfig = (): IPremblyConfig => ({
  appId: process.env.PREMBLY_APP_ID,
  apiKey: process.env.PREMBLY_API_KEY,
});
