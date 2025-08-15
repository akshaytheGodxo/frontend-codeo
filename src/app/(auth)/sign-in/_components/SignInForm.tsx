'use client';

import { useSignIn } from "../_services/useMutations";
import {
    signInDefaultValues,
    signInSchema,
    SignInSchema
} from "../_types/signInSchema"
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormLabel,
    FormMessage,
    FormItem
} from "@/app/components/ui/form";
import Link from "next/link";

export default function SignInForm() {
    const form = useForm<SignInSchema>({
        defaultValues: signInDefaultValues,
        resolver: zodResolver(signInSchema),
    })


    const signInMutation = useSignIn();

    const onSubmit = (data: SignInSchema) => {
        signInMutation.mutate(data);
    }


    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField control={form.control} name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input type="email" placeholder="Email" {...field}/>
                            </FormControl >
                                <FormDescription>Enter your email address</FormDescription>
                                <FormMessage />
                        </FormItem>
                    )}
                ></FormField>
                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                                <Input type="password" placeholder="********" {...field} />
                            </FormControl>
                            <FormDescription>Your password must be at least 6 characters long.</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                ></FormField>
                <Button type="submit" className="w-full bg-black text-white" >Sign In</Button>
            </form>
        </Form>
    )

}



