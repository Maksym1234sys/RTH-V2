import { useState } from "react";
import { Message, MessageContent } from "../shared/ui/message";
import { Composer } from "./Composer";
import { StartScreen } from "./StartScreen";
import { pickGreeting } from "./greetings";
import "./chat.css";

type SentMessage = {
  id: string;
  text: string;
  files: string[];
};

type ChatViewProps = {
  draft: string;
  onDraftChange: (value: string) => void;
};

export function ChatView({ draft, onDraftChange }: ChatViewProps) {
  const [greeting] = useState(pickGreeting);
  const [messages, setMessages] = useState<SentMessage[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [mode, setMode] = useState("Auto");
  const [effort, setEffort] = useState("Mid");

  const send = () => {
    const body = draft.trim();
    if (!body) return;
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text: body, files: files.map((file) => file.name) },
    ]);
    onDraftChange("");
    setFiles([]);
  };

  const composer = (
    <Composer
      value={draft}
      onValueChange={onDraftChange}
      files={files}
      onAddFiles={(added) => setFiles((prev) => [...prev, ...added])}
      onRemoveFile={(index) => setFiles((prev) => prev.filter((_, i) => i !== index))}
      onSubmit={send}
      mode={mode}
      onModeChange={setMode}
      effort={effort}
      onEffortChange={setEffort}
    />
  );

  return (
    <>
      <div className="chat-scroll">
        <div className="chat-scroll__inner">
          {messages.length === 0 ? (
            <StartScreen greeting={greeting}>{composer}</StartScreen>
          ) : (
            <div className="feed">
              {messages.map((message) => (
                <Message key={message.id} from="user">
                  <MessageContent>
                    {message.files.length > 0 && (
                      <p className="feed__files">{message.files.join(" · ")}</p>
                    )}
                    {message.text}
                  </MessageContent>
                </Message>
              ))}
            </div>
          )}
        </div>
      </div>

      {messages.length > 0 && <footer className="composer-dock">{composer}</footer>}
    </>
  );
}
