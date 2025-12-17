export type Priority = "low" | "medium" | "high";

export type TaskStatus = "todo" | "in-progress" | "complete";

export interface Label {
  id: string;
  name: string;
  color: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: Priority;
  dueDate?: string; // ISO date string
  labels: string[]; // Label IDs
}

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

// Predefined labels
export const DEFAULT_LABELS: Label[] = [
  { id: "bug", name: "Bug", color: "#ef4444" },
  { id: "feature", name: "Feature", color: "#8b5cf6" },
  { id: "design", name: "Design", color: "#ec4899" },
  { id: "docs", name: "Docs", color: "#06b6d4" },
  { id: "refactor", name: "Refactor", color: "#f59e0b" },
  { id: "urgent", name: "Urgent", color: "#dc2626" },
];

// Priority colors
export const PRIORITY_CONFIG = {
  low: { label: "Low", color: "#6b7280", bgColor: "rgba(107, 114, 128, 0.15)" },
  medium: { label: "Medium", color: "#f59e0b", bgColor: "rgba(245, 158, 11, 0.15)" },
  high: { label: "High", color: "#ef4444", bgColor: "rgba(239, 68, 68, 0.15)" },
};
