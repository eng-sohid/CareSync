import ContactForm from "@/components/contact/ContactForm";
import SupportInfo from "@/components/contact/SupportInfo";

export default function Page() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <h1 className="text-4xl font-bold">Contact us</h1>
      <p className="mt-2 max-w-prose text-muted">
        Questions about a booking, a payment or your account? Send us a ticket
        and we will get back to you.
      </p>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <ContactForm />
        <SupportInfo />
      </div>
    </section>
  );
}
