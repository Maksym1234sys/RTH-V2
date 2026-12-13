/**
 * Adapted from ai-elements Message / MessageContent
 * (https://github.com/vercel/ai-elements, packages/elements/src/message.tsx, MIT).
 * Changes: Tailwind + cn removed, `from` role mapping kept, branch/toolbar parts
 * dropped (not needed), flat tokens via .message/.message-content classes.
 * `.message-bubble` carries the overflow-wrap rule from the project invariants.
 */
import type { ComponentProps, HTMLAttributes } from "react";
import { cx } from "./cx";

export type MessageProps = HTMLAttributes<HTMLDivElement> & {
  from: "user" | "assistant" | "system";
};

export function Message({ className, from, ...props }: MessageProps) {
  return <div className={cx("message", `message--${from}`, className)} {...props} />;
}

export type MessageContentProps = ComponentProps<"div">;

export function MessageContent({ className, ...props }: MessageContentProps) {
  return <div className={cx("message-content", "message-bubble", className)} {...props} />;
}
