import { useState } from "react";
import { ChatView } from "./chat/ChatView";
import { Shell } from "./shell/Shell";
import { SessionRail } from "./shell/SessionRail";

export function App() {
  const [railOpen, setRailOpen] = useState(() => window.matchMedia("(min-width: 768px)").matches);
  const [model, setModel] = useState("RTH-Core v2.4");
  const [draft, setDraft] = useState("");
  const [activeSession, setActiveSession] = useState<string | null>("ssrf");

  return (
    <Shell
      railOpen={railOpen}
      onToggleRail={() => setRailOpen((prev) => !prev)}
      model={model}
      onModelChange={setModel}
      rail={
        <SessionRail
          activeSession={activeSession}
          onSelect={(id, prompt) => {
            setActiveSession(id);
            setDraft(prompt);
          }}
          onNewSession={() => {
            setActiveSession(null);
            setDraft("");
          }}
        />
      }
    >
      <ChatView draft={draft} onDraftChange={setDraft} />
    </Shell>
  );
}
