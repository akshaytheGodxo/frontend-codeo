import {signIn, signOut} from './mutations';
import { SignInSchema } from '../_types/signInSchema';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/router';

const useSignIn = () => {
    return useMutation({
        mutationFn: async(data: SignInSchema) => await signIn(data),
    })
}

const useSignOut = () => {
    const router = useRouter();
    return useMutation({
        mutationFn: async() => {
            await signOut();
            router.push('/');
        },
    })
}
export { useSignIn, useSignOut };