import { ChatView } from "./chat/ChatView";
import { Shell } from "./shell/Shell";

export function App() {
  return (
    <Shell>
      <ChatView />
    </Shell>
  );
}
