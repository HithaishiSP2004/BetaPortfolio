export type TerminalEntryType =
  | "boot"
  | "project"
  | "hackathon"
  | "research"
  | "speaking"
  | "stack"
  | "status"
  | "learning";

export type TerminalStatus = "ok" | "running" | "warn" | "info";

export type TerminalEntry = {
  type: TerminalEntryType;
  command: string;
  output: string[];
  status?: TerminalStatus;
};

export type TerminalLogLine = {
  id: string;
  kind: "command" | "output" | "system";
  text: string;
  status?: TerminalStatus;
};
