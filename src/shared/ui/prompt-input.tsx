/**
 * Adapted from prompt-kit PromptInput (https://github.com/ibelick/prompt-kit,
 * components/prompt-kit/prompt-input.tsx, MIT).
 * Changes: Tailwind classes -> project classes, Radix tooltip wrapper and
 * PromptInputAction dropped (tooltips are not used in the start screen),
 * cn -> cx. Behaviour (autosize, Enter submits, Shift+Enter newline,
 * value/onValueChange, maxHeight) is unchanged.
 */
import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ComponentProps,
  type KeyboardEvent,
  type MouseEventHandler,
  type ReactNode,
  type RefObject,
} from "react";
import { cx } from "./cx";
import { Textarea } from "./textarea";
import "./prompt-input.css";

type PromptInputContextValue = {
  value: string;
  setValue: (value: string) => void;
  maxHeight: number | string;
  onSubmit?: () => void;
  disabled: boolean;
  textareaRef: RefObject<HTMLTextAreaElement | null>;
};

const PromptInputContext = createContext<PromptInputContextValue>({
  value: "",
  setValue: () => {},
  maxHeight: 240,
  disabled: false,
  textareaRef: { current: null },
});

export type PromptInputProps = {
  value?: string;
  onValueChange?: (value: string) => void;
  maxHeight?: number | string;
  onSubmit?: () => void;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
} & Omit<ComponentProps<"div">, "onSubmit">;

export function PromptInput({
  className,
  maxHeight = 240,
  value,
  onValueChange,
  onSubmit,
  disabled = false,
  children,
  onClick,
  ...props
}: PromptInputProps) {
  const [internalValue, setInternalValue] = useState(value ?? "");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleClick: MouseEventHandler<HTMLDivElement> = (event) => {
    if (!disabled) textareaRef.current?.focus();
    onClick?.(event);
  };

  return (
    <PromptInputContext.Provider
      value={{
        value: value ?? internalValue,
        setValue: onValueChange ?? setInternalValue,
        maxHeight,
        onSubmit,
        disabled,
        textareaRef,
      }}
    >
      <div
        className={cx("prompt-input", disabled && "prompt-input--disabled", className)}
        onClick={handleClick}
        {...props}
      >
        {children}
      </div>
    </PromptInputContext.Provider>
  );
}

function usePromptInput() {
  return useContext(PromptInputContext);
}

const resize = (el: HTMLTextAreaElement | null, maxHeight: number | string) => {
  if (!el) return;
  el.style.height = "auto";
  el.style.height =
    typeof maxHeight === "number"
      ? `${Math.min(el.scrollHeight, maxHeight)}px`
      : `min(${el.scrollHeight}px, ${maxHeight})`;
};

export type PromptInputTextareaProps = { disableAutosize?: boolean } & ComponentProps<
  typeof Textarea
>;

export function PromptInputTextarea({
  className,
  onKeyDown,
  disableAutosize = false,
  ...props
}: PromptInputTextareaProps) {
  const { value, setValue, maxHeight, onSubmit, disabled, textareaRef } = usePromptInput();

  useLayoutEffect(() => {
    if (!disableAutosize) resize(textareaRef.current, maxHeight);
  }, [value, maxHeight, disableAutosize, textareaRef]);

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    if (!disableAutosize) resize(event.target, maxHeight);
    setValue(event.target.value);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (!event.nativeEvent.isComposing) onSubmit?.();
    }
    onKeyDown?.(event);
  };

  return (
    <Textarea
      ref={textareaRef}
      value={value}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      rows={1}
      disabled={disabled}
      className={cx("prompt-input__textarea", className)}
      {...props}
    />
  );
}

export function PromptInputActions({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx("prompt-input__actions", className)} {...props} />;
}
