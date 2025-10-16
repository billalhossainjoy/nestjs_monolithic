import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { admin, phoneNumber } from 'better-auth/plugins';

export const auth = betterAuth({
  basePath: '/api/auth',

  database: prismaAdapter(
    {},
    {
      provider: 'postgresql',
    },
  ),

  emailVerification: {
    sendOnSignIn: true,
    sendVerificationEmail: async () => {},
    autoSignInAfterVerification: true,
  },

  emailAndPassword: {
    enabled: true,
    sendResetPassword: async () => {},
    requireEmailVerification: true,
  },

  plugins: [
    admin({
      defaultRole: 'user',
      adminRoles: ['admin'],
    }),
    phoneNumber(),
  ],

  customUserFields: {
    phone: {
      type: 'string',
      required: false,
    },
  },
});
