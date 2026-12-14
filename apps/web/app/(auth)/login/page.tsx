import { AuthPanel } from "@/components/layout/auth-panel";
import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginPage() {
    return (
        <AuthPanel
            title="Log in"
            description="Use your account to browse listings and connect with sellers."
        >
            <LoginForm />
        </AuthPanel>
    );
}
