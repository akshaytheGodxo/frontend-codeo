import NextAuth from "next-auth";
import { prisma } from "@/lib/db";

import { comparePassword, toStringSafe,  } from "./utils";
import Credentials from "next-auth/providers/credentials";
import { signInSchema } from "@/app/(auth)/sign-in/_types/signInSchema";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
    interface User {
        id: string;
        name?: string | null;
        role?: string | null;
        email?: string | null;
    }
    interface Session {
        user: {
            id: string;
            name?: string | null;
            role?: string | null;
            email?: string | null;
            image?: string | null;
        };
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        id: string;
        name?: string | null;
        role?: string | null;
    }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            credentials: {
                email: {},
                password: {},
            },

            authorize: async (credentials) => {
                if (!credentials || !credentials.email || !credentials.password) {
                    throw new Error("Email and password are required");
                }
                const validatedCredentials = signInSchema.parse(credentials);
                
                const user = await prisma.user.findUnique({
                    where: {
                        email: validatedCredentials.email,
                    },
                });

                if (!user) {
                    throw new Error("Invalid email or password");
                }

                const isPasswordValid = await comparePassword(
                    validatedCredentials.password,
                    user.password
                );

                if (!isPasswordValid) {
                    throw new Error("Invalid email or password");
                }

                return {
                    id: toStringSafe(user.id),
                    name: user.name,
                    email: user.email,
                };
            },  
        }),
    ],

    pages: {
        signIn: "/sign-in",
    },

    callbacks: {
        jwt({ token, user }) {
            const clonedToken = token;
            if (user) {
                clonedToken.id = user.id;
                clonedToken.name = user.name || null;
                clonedToken.role = user.role || null;
                clonedToken.email = user.email || null;
            }

            return clonedToken;
        },

        session({ session, token }) {
            const clonedSession = session;
            if (!clonedSession.user) {
                clonedSession.user = {
                    id: token.id as string,
                    name: token.name || null,
                    role: token.role || null,
                    email: token.email || null,
                    image: null
                };
            } else {
                clonedSession.user.id = token.id as string;
                clonedSession.user.name = token.name || null;
                clonedSession.user.role = token.role || null;
            }

            return clonedSession;
        }
    },
    secret: process.env.AUTH_SECRET
})