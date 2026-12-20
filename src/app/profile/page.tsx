import ProfileForm from "@/components/profile/ProfileForm";

export default function Page() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="text-4xl font-bold">Profile settings</h1>
      <p className="mb-8 mt-2 text-muted">
        Update your details and photo. Your email and account type cannot be
        changed here.
      </p>
      <ProfileForm />
    </section>
  );
}
