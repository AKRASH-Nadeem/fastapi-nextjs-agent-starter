export type Role = "user" | "assistant";

export interface ToolTrace {
  id: string;
  name: string;
  status: "running" | "done";
  output?: string;
}

export interface ChatItem {
  id: string;
  role: Role;
  content: string;
  tools?: ToolTrace[];
}

export type AgentSSEEvent =
  | { event: "token"; data: { text: string } }
  | { event: "tool_call"; data: { id: string; name: string; arguments?: Record<string, unknown> } }
  | { event: "tool_result"; data: { id: string; name: string; output: string } }
  | { event: "done"; data: { mode: "mock" | "live" } }
  | { event: "error"; data: { message: string } };
