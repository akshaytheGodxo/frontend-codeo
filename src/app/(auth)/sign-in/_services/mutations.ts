"use server";

import { signInSchema, SignInSchema } from "@/app/(auth)/sign-in/_types/signInSchema";
import { prisma } from "@/lib/db";
import { signIn as nextAuthSignIn, signOut as nextAuthSignOut} from "@/lib/auth";

const signIn = async (data: SignInSchema) => {
    try {
        const validatedData = signInSchema.parse(data);
        await nextAuthSignIn("credentials", validatedData);
        
    } catch (error: any) {
        throw new Error(`Sign in failed: ${error.message}`);
    }
}

const signOut = async () => {
    try {
        await nextAuthSignOut();
    }

    catch(error: any) {
        throw new Error(`Sign out failed: ${error.message}`);
    }
}

export { signIn, signOut };