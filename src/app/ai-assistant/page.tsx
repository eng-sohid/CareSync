import ChatWindow from "@/components/ai-assistant/ChatWindow";
import HealthDisclaimer from "@/components/ai-assistant/HealthDisclaimer";

export default function Page() {
  return (
    <section className="mx-auto max-w-3xl space-y-4 p-6">
      <h1 className="text-3xl font-bold">AI Health Assistant</h1>
      <HealthDisclaimer />
      <ChatWindow />
    </section>
  );
}
