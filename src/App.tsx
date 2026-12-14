import { useState } from "react";
import { ChatView } from "./chat/ChatView";
import { Shell } from "./shell/Shell";
import { SettingsView } from "./shell/settings/SettingsView";
import { SessionRail } from "./shell/SessionRail";

export function App() {
  const [railOpen, setRailOpen] = useState(() => window.matchMedia("(min-width: 768px)").matches);
  const [model, setModel] = useState("RTH-Core v2.4");
  const [draft, setDraft] = useState("");
  const [activeSession, setActiveSession] = useState<string | null>("ssrf");
  const [view, setView] = useState<"chat" | "settings">("chat");

  return (
    <Shell
      view={view}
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
            setView("chat");
          }}
          onNewSession={() => {
            setActiveSession(null);
            setDraft("");
            setView("chat");
          }}
          settingsOpen={view === "settings"}
          onOpenSettings={() => setView("settings")}
        />
      }
    >
      {view === "chat" ? (
        <ChatView draft={draft} onDraftChange={setDraft} />
      ) : (
        <SettingsView onBack={() => setView("chat")} />
      )}
    </Shell>
  );
}
