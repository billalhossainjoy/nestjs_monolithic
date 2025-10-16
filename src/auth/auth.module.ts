import { Module } from '@nestjs/common';
import { AuthModule as BaseAuthModule } from '@thallesp/nestjs-better-auth';
import { betterAuth } from 'better-auth';
import { PrismaModule } from '../prisma/prisma.module';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { PrismaService } from '../prisma/prisma.service';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { admin, bearer, phoneNumber } from 'better-auth/plugins';
import { ConfigService } from '@nestjs/config';
import { jwt } from 'better-auth/plugins/jwt';
import { MailService } from '../mail/mail.service';
import { MailModule } from '../mail/mail.module';
import { ModuleRef } from '@nestjs/core';

@Module({
  imports: [
    PrismaModule,
    MailModule,
    BaseAuthModule.forRootAsync({
      imports: [PrismaModule, MailModule],
      useFactory: (
        prisma: PrismaService,
        configService: ConfigService,
        moduleRef: ModuleRef,
      ) => ({
        auth: betterAuth({
          basePath: '/api/auth',

          trustedOrigins: ['http://localhost:3000', 'http://localhost:3001'],

          database: prismaAdapter(prisma, {
            provider: 'postgresql',
          }),

          emailVerification: {
            sendOnSignIn: true,
            sendVerificationEmail: async ({ user, url }) => {
              const authService = moduleRef.get(AuthService, {
                strict: false,
              });

              await authService.sendVerificationMail(user, url);
            },
            autoSignInAfterVerification: true,
          },

          emailAndPassword: {
            enabled: true,
            sendResetPassword: async ({ user, url }) => {
              const authService = moduleRef.get(AuthService, {
                strict: false,
              });
              await authService.sendVerificationMail(user, url);
            },
            requireEmailVerification: true,
          },

          plugins: [
            admin({
              defaultRole: 'user',
              adminRoles: ['admin'],
            }),
            phoneNumber(),
            jwt(),
            bearer({
              requireSignature: true,
            }),
          ],

          customUserFields: {
            phone: {
              type: 'string',
              required: false,
            },
          },

          socialProviders: {
            google: {
              prompt: 'select_account',
              clientId: configService.getOrThrow<string>('GOOGLE_CLIENT_ID'),
              clientSecret: configService.getOrThrow<string>(
                'GOOGLE_CLIENT_SECRET',
              ),
              redirectURI: configService.getOrThrow<string>(
                'GOOGLE_REDIRECT_URI',
              ),
            },
          },
        }),
      }),
      inject: [PrismaService, ConfigService, ModuleRef],
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, MailService],
})
export class AuthModule {}
