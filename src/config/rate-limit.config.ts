interface ThrottleConfig {
  ttl: number;
  limit: number;
}

interface RateLimitConfig {
  global: ThrottleConfig;
  auth: {
    login: ThrottleConfig;
    googleOAuth: ThrottleConfig;
    forgotPassword: ThrottleConfig;
    resendOtp: ThrottleConfig;
    signup: ThrottleConfig;
    verifyAccount: ThrottleConfig;
    resetPassword: ThrottleConfig;
    refreshToken: ThrottleConfig;
  };
  payment: {
    initiate: ThrottleConfig;
    callback: ThrottleConfig;
  };
  order: {
    create: ThrottleConfig;
    checkout: ThrottleConfig;
    cancel: ThrottleConfig;
  };
  review: {
    create: ThrottleConfig;
    modify: ThrottleConfig;
  };
  api: {
    default: ThrottleConfig;
    read: ThrottleConfig;
    write: ThrottleConfig;
  };
}

export const rateLimitConfig: RateLimitConfig = {
  global: {
    ttl: 60000,
    limit: 100,
  },
  auth: {
    login: {
      ttl: 60000,
      limit: 5,
    },
    googleOAuth: {
      ttl: 60000,
      limit: 5,
    },
    forgotPassword: {
      ttl: 300000,
      limit: 3,
    },
    resendOtp: {
      ttl: 300000,
      limit: 3,
    },
    signup: {
      ttl: 300000,
      limit: 3,
    },
    verifyAccount: {
      ttl: 60000,
      limit: 5,
    },
    resetPassword: {
      ttl: 300000,
      limit: 3,
    },
    refreshToken: {
      ttl: 60000,
      limit: 10,
    },
  },
  payment: {
    initiate: {
      ttl: 60000,
      limit: 10,
    },
    callback: {
      ttl: 60000,
      limit: 20,
    },
  },
  order: {
    create: {
      ttl: 60000,
      limit: 10,
    },
    checkout: {
      ttl: 60000,
      limit: 10,
    },
    cancel: {
      ttl: 60000,
      limit: 15,
    },
  },
  review: {
    create: {
      ttl: 300000,
      limit: 5,
    },
    modify: {
      ttl: 60000,
      limit: 10,
    },
  },
  api: {
    default: {
      ttl: 60000,
      limit: 60,
    },
    read: {
      ttl: 60000,
      limit: 100,
    },
    write: {
      ttl: 60000,
      limit: 30,
    },
  },
};
