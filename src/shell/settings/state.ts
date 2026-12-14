export type ProviderPreset = {
  id: string;
  label: string;
  baseUrl: string;
  model: string;
};

export const PROVIDERS: ProviderPreset[] = [
  { id: "unsloth-local", label: "Unsloth Local", baseUrl: "http://127.0.0.1:8080/v1", model: "Qwen3.6-A3B-Albitrated-Heretic:Q4_K_M" },
  { id: "unsloth-remote", label: "Unsloth Remote", baseUrl: "https://studio.unsloth.ai/v1", model: "unsloth/Qwen3.6-32B-Instruct-GGUF" },
  { id: "gemini", label: "Gemini", baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai/", model: "gemini-2.5-pro" },
  { id: "openai", label: "OpenAI Compatible", baseUrl: "https://api.openai.com/v1", model: "gpt-4.1" },
  { id: "anthropic", label: "Anthropic", baseUrl: "https://api.anthropic.com/v1", model: "claude-sonnet-4-5" },
  { id: "ollama", label: "Ollama", baseUrl: "http://127.0.0.1:11434/v1", model: "qwen3:32b" },
];

export const DEFAULT_SYSTEM_PROMPT =
  "You are RTH (Red Team Harness), an autonomous offensive security assistant. Verify vulnerabilities with minimal, reproducible PoCs, report exact HTTP evidence, and provide concrete remediation steps.";

export type SettingsState = {
  providerId: string;
  baseUrl: string;
  model: string;
  apiKey: string;
  systemPrompt: string;
  systemPromptFile: string;
  contextLength: string;
  maxTokens: string;
  temperature: string;
  topP: string;
  topK: string;
  minP: string;
  repeatPenalty: string;
  seed: string;
  preserveThinking: boolean;
  flashAttention: boolean;
  mcp: Record<string, boolean>;
  skills: Record<string, boolean>;
  subagentIsolation: boolean;
  maxParallel: string;
  subagentContext: string;
  theme: string;
  compactChat: boolean;
  interfaceLanguage: string;
  responseLanguage: string;
};

export const DEFAULT_SETTINGS: SettingsState = {
  providerId: "unsloth-local",
  baseUrl: PROVIDERS[0].baseUrl,
  model: PROVIDERS[0].model,
  apiKey: "",
  systemPrompt: DEFAULT_SYSTEM_PROMPT,
  systemPromptFile: "rth-system-prompt.md",
  contextLength: "32768",
  maxTokens: "4096",
  temperature: "0.2",
  topP: "0.95",
  topK: "40",
  minP: "0.05",
  repeatPenalty: "1.1",
  seed: "-1",
  preserveThinking: true,
  flashAttention: true,
  mcp: { "http-probe": true, filesystem: true, "nuclei-runner": false },
  skills: { "jwt-audit": true, "ssrf-scanner": true, "k8s-rbac-review": false },
  subagentIsolation: true,
  maxParallel: "2",
  subagentContext: "32K",
  theme: "minimal-dark",
  compactChat: true,
  interfaceLanguage: "en",
  responseLanguage: "match",
};

export type SettingsPatch = Partial<SettingsState>;
