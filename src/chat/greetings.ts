const GREETINGS = [
  "Hi! All systems nominal, ports open for good ideas.",
  "Online. Perimeter is clean, logs are quiet. What are we testing today?",
  "Session is up, scoped to your own targets. Where do we start?",
  "Quiet hours. Good time for a careful scan — give me a vector.",
  "Logs are writing, boundaries hold. Describe the task.",
  "Ready. Recon first, report second.",
];

export function pickGreeting(): string {
  return GREETINGS[Math.floor(Math.random() * GREETINGS.length)];
}
