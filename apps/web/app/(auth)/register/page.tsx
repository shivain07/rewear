import { AuthPanel } from "@/components/layout/auth-panel";
import { RegisterForm } from "@/features/auth/components/register-form";

export default function RegisterPage() {
    return (
        <AuthPanel
            title="Create an account"
            description="New accounts start as buyers. You can sell later from the same account."
        >
            <RegisterForm />
        </AuthPanel>
    );
}
