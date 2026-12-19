import AuthShell from "@/components/auth/AuthShell";
import SignUpForm from "@/components/auth/SignUpForm";

export default function Page() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Register as a patient to book visits, or as a doctor to manage your schedule."
    >
      <SignUpForm />
    </AuthShell>
  );
}
