import { AuthPanel } from "@/components/layout/auth-panel";
import { RegisterForm } from "@/features/auth/components/register-form";

export default function RegisterPage() {
    return (
        <AuthPanel
            title="Create an account"
            description="We'll email you a verification link. New accounts start as buyers."
        >
            <RegisterForm />
        </AuthPanel>
    );
}
