import ProfileForm from "@/components/profile/ProfileForm";

export default function Page() {
  return (
    <section className="mx-auto max-w-xl p-6">
      <h1 className="mb-6 text-2xl font-bold">Profile Settings</h1>
      <ProfileForm />
    </section>
  );
}
