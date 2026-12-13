import { useRef, type ChangeEvent } from "react";
import { Button } from "../shared/ui/button";
import { ArrowUpIcon, EllipsisVerticalIcon, PaperclipIcon, PlusIcon } from "../shared/ui/icons";
import {
  PromptInput,
  PromptInputActions,
  PromptInputTextarea,
} from "../shared/ui/prompt-input";
import "./chat.css";

type ComposerProps = {
  value: string;
  onValueChange: (value: string) => void;
  files: File[];
  onAddFiles: (files: File[]) => void;
  onRemoveFile: (index: number) => void;
  onSubmit: () => void;
};

export function Composer({
  value,
  onValueChange,
  files,
  onAddFiles,
  onRemoveFile,
  onSubmit,
}: ComposerProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFiles = (event: ChangeEvent<HTMLInputElement>) => {
    onAddFiles(Array.from(event.target.files ?? []));
    event.target.value = "";
  };

  return (
    <div className="composer">
      {files.length > 0 && (
        <ul className="composer__files">
          {files.map((file, index) => (
            <li key={`${file.name}-${index}`} className="composer__file">
              <PaperclipIcon />
              <span className="composer__file-name">{file.name}</span>
              <button
                type="button"
                className="composer__file-remove"
                aria-label={`Убрать ${file.name}`}
                onClick={() => onRemoveFile(index)}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      <PromptInput
        value={value}
        onValueChange={onValueChange}
        onSubmit={onSubmit}
      >
        <PromptInputActions>
          <Button aria-label="Прикрепить документ" onClick={() => fileRef.current?.click()}>
            <PlusIcon />
          </Button>
          {/* Заглушка: без меню и обработчика, раскрывается на следующем этапе. */}
          <Button aria-label="Дополнительные действия" title="Ещё">
            <EllipsisVerticalIcon />
          </Button>
          <input
            ref={fileRef}
            type="file"
            multiple
            hidden
            onChange={handleFiles}
            tabIndex={-1}
          />
        </PromptInputActions>

        <PromptInputTextarea
          placeholder="Опиши задачу — например, проверь периметр локальной сети"
          aria-label="Запрос"
          autoFocus
        />

        <PromptInputActions>
          <Button
            variant="primary"
            aria-label="Отправить"
            disabled={!value.trim()}
            onClick={onSubmit}
          >
            <ArrowUpIcon />
          </Button>
        </PromptInputActions>
      </PromptInput>

      <p className="composer__hint">Enter — отправить · Shift+Enter — новая строка</p>
    </div>
  );
}
