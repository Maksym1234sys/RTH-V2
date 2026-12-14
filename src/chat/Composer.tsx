import { useRef, type ChangeEvent } from "react";
import { Button } from "../shared/ui/button";
import { Dropdown, type DropdownOption } from "../shared/ui/dropdown";
import {
  ArrowUpIcon,
  EllipsisVerticalIcon,
  PaperclipIcon,
  PlusIcon,
} from "../shared/ui/icons";
import {
  PromptInput,
  PromptInputActions,
  PromptInputTextarea,
} from "../shared/ui/prompt-input";
import "./chat.css";

const MODES: DropdownOption[] = [
  { value: "Auto", label: "Auto" },
  { value: "Plan", label: "Plan" },
  { value: "Ask Only", label: "Ask Only" },
];

const EFFORTS: DropdownOption[] = [
  { value: "Min", label: "Min" },
  { value: "Mid", label: "Mid" },
  { value: "Max", label: "Max" },
];

type ComposerProps = {
  value: string;
  onValueChange: (value: string) => void;
  files: File[];
  onAddFiles: (files: File[]) => void;
  onRemoveFile: (index: number) => void;
  onSubmit: () => void;
  mode: string;
  onModeChange: (mode: string) => void;
  effort: string;
  onEffortChange: (effort: string) => void;
};

export function Composer({
  value,
  onValueChange,
  files,
  onAddFiles,
  onRemoveFile,
  onSubmit,
  mode,
  onModeChange,
  effort,
  onEffortChange,
}: ComposerProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFiles = (event: ChangeEvent<HTMLInputElement>) => {
    onAddFiles(Array.from(event.target.files ?? []));
    event.target.value = "";
  };

  return (
    <PromptInput value={value} onValueChange={onValueChange} onSubmit={onSubmit}>
      {files.length > 0 && (
        <ul className="composer__files">
          {files.map((file, index) => (
            <li key={`${file.name}-${index}`} className="composer__file">
              <PaperclipIcon />
              <span className="composer__file-name">{file.name}</span>
              <button
                type="button"
                className="composer__file-remove"
                aria-label={`Remove ${file.name}`}
                onClick={() => onRemoveFile(index)}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      <PromptInputTextarea
        rows={2}
        placeholder="Ask anything or drop a target..."
        aria-label="Prompt"
        autoFocus
      />

      <div className="prompt-input__row">
        <PromptInputActions>
          <Button variant="outline" aria-label="Attach scope" onClick={() => fileRef.current?.click()}>
            <PlusIcon size={17} />
          </Button>
          {/* Stub: no menu, no handler — reserved for the next stage. */}
          <Button variant="outline" className="composer__stub" aria-label="More actions">
            <EllipsisVerticalIcon size={17} />
          </Button>
          <input ref={fileRef} type="file" multiple hidden onChange={handleFiles} tabIndex={-1} />
          <Dropdown
            ariaLabel="Execution mode"
            value={mode}
            options={MODES}
            onChange={onModeChange}
          />
          <Dropdown
            ariaLabel="Think effort"
            value={effort}
            options={EFFORTS}
            onChange={onEffortChange}
            prefix="Think: "
          />
        </PromptInputActions>

        <Button
          variant="primary"
          aria-label="Start run"
          disabled={!value.trim()}
          onClick={onSubmit}
        >
          <ArrowUpIcon />
        </Button>
      </div>
    </PromptInput>
  );
}
