import SignInForm from "./_components/SignInForm";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";


const Page = async () => {
    const session = await auth();
    if (session) {
        redirect("/dashboard");
    }

    return (
        <div className="flex min-h-screen items-center justify-center">
            <SignInForm />
        </div>
    )
}
export default Page;