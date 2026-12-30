import 'server-only';

import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { betterAuth, type BetterAuthOptions } from 'better-auth';

import { getApplicationDatabase, getMongoClient } from '@/lib/db/mongo-client';
import { UserModel } from '@/lib/db/models';
import { connectToDatabase } from '@/lib/db/connect';
import { PUBLIC_REGISTRATION_ROLES, ROLES, type Role } from '@/lib/roles';

let authPromise: ReturnType<typeof createAuth> | null = null;

function isPublicRegistrationRole(value: unknown): value is (typeof PUBLIC_REGISTRATION_ROLES)[number] {
  return typeof value === 'string' && (PUBLIC_REGISTRATION_ROLES as readonly string[]).includes(value);
}

function getRequiredSecret(): string {
  const secret = process.env.BETTER_AUTH_SECRET;
  if (!secret || secret === 'replace-with-a-long-random-value') {
    throw new Error('BETTER_AUTH_SECRET must be configured with a long random value.');
  }
  return secret;
}

function getTransactionSetting(): boolean {
  return process.env.MONGODB_TRANSACTIONS !== 'false';
}

async function createAuth() {
  const [database, client] = await Promise.all([getApplicationDatabase(), getMongoClient()]);

  const options = {
    appName: 'School Diary',
    baseURL: process.env.BETTER_AUTH_URL,
    secret: getRequiredSecret(),
    database: mongodbAdapter(database, {
      client,
      transaction: getTransactionSetting(),
    }),
    user: {
      // Keep Better Auth's auth records distinct from the existing Mongoose `users` collection.
      modelName: 'authUser',
      additionalFields: {
        role: {
          type: 'string',
          required: false,
          defaultValue: 'STUDENT',
          input: true,
          returned: true,
        },
        status: {
          type: 'string',
          required: false,
          defaultValue: 'ACTIVE',
          input: false,
          returned: true,
        },
        phone: {
          type: 'string',
          required: false,
          input: true,
          returned: true,
        },
      },
      validateUserInfo: ({ user, source }) => {
        if (source.action !== 'create-user') return;
        if (user.role !== undefined && !isPublicRegistrationRole(user.role)) {
          return {
            error: 'invalid_registration_role',
            errorDescription: 'Public registration is limited to Student and Parent accounts.',
          };
        }
      },
    },
    session: {
      modelName: 'authSession',
      expiresIn: 60 * 60 * 24 * 7,
      updateAge: 60 * 60 * 24,
      cookieCache: { enabled: false },
    },
    account: { modelName: 'authAccount' },
    verification: {
      modelName: 'authVerification',
      storeIdentifier: 'hashed',
    },
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
      maxPasswordLength: 128,
      autoSignIn: true,
      revokeSessionsOnPasswordReset: true,
    },
    trustedOrigins: process.env.BETTER_AUTH_TRUSTED_ORIGINS
      ?.split(',')
      .map((origin) => origin.trim())
      .filter(Boolean),
    advanced: {
      useSecureCookies: process.env.NODE_ENV === 'production',
      database: { joins: true },
    },
    rateLimit: {
      enabled: true,
      window: 60,
      max: 100,
      customRules: {
        '/sign-in/email': { window: 60, max: 10 },
        '/sign-up/email': { window: 60, max: 5 },
      },
    },
    databaseHooks: {
      user: {
        create: {
          before: async (user) => {
            const requestedRole = user.role;
            if (requestedRole !== undefined && !isPublicRegistrationRole(requestedRole)) return false;
            await connectToDatabase();
            const existingDomainUser = await UserModel.exists({ email: user.email.toLowerCase() });
            if (existingDomainUser) return false;
            return {
              data: {
                ...user,
                role: requestedRole ?? 'STUDENT',
                status: 'ACTIVE',
              },
            };
          },
          after: async (user) => {
            await connectToDatabase();
            await UserModel.create({
              authUserId: user.id,
              name: user.name,
              email: user.email.toLowerCase(),
              emailVerified: user.emailVerified,
              image: user.image,
              phone: user.phone,
              role: isPublicRegistrationRole(user.role) ? user.role : 'STUDENT',
              status: 'ACTIVE',
            });
          },
        },
        update: {
          before: async (user) => {
            if ('role' in user || 'status' in user) return false;
          },
        },
      },
    },
  } satisfies BetterAuthOptions;

  return betterAuth(options);
}

export async function getAuth() {
  authPromise ??= createAuth();
  return authPromise;
}

export type AuthRole = Role;
export { ROLES };
