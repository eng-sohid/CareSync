import AuthShell from "@/components/auth/AuthShell";
import SignInForm from "@/components/auth/SignInForm";

export default function Page() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to manage your appointments."
    >
      <SignInForm />
    </AuthShell>
  );
}
