import ChatWindow from "@/components/ai-assistant/ChatWindow";
import HealthDisclaimer from "@/components/ai-assistant/HealthDisclaimer";

export default function Page() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-4xl font-bold">AI health assistant</h1>
      <p className="mt-2 text-muted">
        Not sure which doctor to see? Tell me what is bothering you.
      </p>
      <div className="mt-6">
        <HealthDisclaimer />
      </div>
      <div className="mt-4">
        <ChatWindow />
      </div>
    </section>
  );
}
