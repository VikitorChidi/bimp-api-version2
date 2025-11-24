export interface JwtSecurityConfig {
  algorithm: 'RS256';
  privateKey: string;
  publicKey: string;
  accessTokenExpiry: string;
  refreshTokenExpiry: string;
  maxRefreshCount: number;
  issuer: string;
  audience: string;
}

/**
 * Load RSA keys for JWT signing and verification from environment variables
 * Keys are stored in .env with escaped newlines (\n) which need to be converted to actual newlines
 */
const loadKeys = (): { privateKey: string; publicKey: string } => {
  const privateKey = process.env.JWT_PRIVATE_KEY;
  const publicKey = process.env.JWT_PUBLIC_KEY;

  if (!privateKey || !publicKey) {
    throw new Error(
      'JWT_PRIVATE_KEY and JWT_PUBLIC_KEY must be set in environment variables. ' +
      'Generate keys using: openssl genrsa -out private.key 2048 && ' +
      'openssl rsa -in private.key -pubout -out public.key, ' +
      'then add them to .env with escaped newlines (\\n)'
    );
  }

  // Replace escaped newlines with actual newlines
  return {
    privateKey: privateKey.replace(/\\n/g, '\n'),
    publicKey: publicKey.replace(/\\n/g, '\n'),
  };
};

export const jwtSecurityConfig = (): JwtSecurityConfig => {
  const { privateKey, publicKey } = loadKeys();

  return {
    algorithm: 'RS256',
    privateKey,
    publicKey,
    // For e-commerce: shorter access tokens for better security
    accessTokenExpiry: process.env.JWT_ACCESS_TOKEN_EXPIRY || '10m', // 10 minutes
    refreshTokenExpiry: process.env.JWT_REFRESH_TOKEN_EXPIRY || '7d', // 7 days
    // Maximum number of times a refresh token can be used
    maxRefreshCount: parseInt(process.env.JWT_MAX_REFRESH_COUNT || '5', 10),
    // Token issuer and audience for additional validation
    issuer: process.env.JWT_ISSUER || 'green-pasture-api',
    audience: process.env.JWT_AUDIENCE || 'green-pasture-client',
  };
};
