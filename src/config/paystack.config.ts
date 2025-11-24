// src/config/paystack.config.ts
import { config } from 'dotenv';
config();

export const paystackConfig = () => ({
  secretKey: process.env.PAYSTACK_SECRET_KEY,
  baseUrl: process.env.PAYSTACK_BASE_URL,
});
