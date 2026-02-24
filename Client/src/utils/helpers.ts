import { Severity, TaskStatus } from "../types/types";

export const STATUS_LABEL: Record<TaskStatus, string> = {
  backlog: "Backlog",
  in_progress: "In Progress",
  review: "Review",
  done: "Done",
};

export const STATUS_ORDER: TaskStatus[] = [
  "backlog",
  "in_progress",
  "review",
  "done",
];

export const SEVERITY_LABEL: Record<Severity, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export function severityChipSx(severity: Severity) {
  switch (severity) {
    case "high":
      return {
        label: "HIGH",
        sx: {
          borderColor: "rgba(239,68,68,0.55)",
          color: "rgb(185,28,28)",
          bgcolor: "rgba(239,68,68,0.10)",
          fontWeight: 700,
          letterSpacing: 0.4,
        },
      };
    case "medium":
      return {
        label: "MEDIUM",
        sx: {
          borderColor: "rgba(245,158,11,0.55)",
          color: "rgb(146,64,14)",
          bgcolor: "rgba(245,158,11,0.12)",
          fontWeight: 700,
          letterSpacing: 0.4,
        },
      };
    default:
      return {
        label: "LOW",
        sx: {
          borderColor: "rgba(16,185,129,0.55)",
          color: "rgb(4,120,87)",
          bgcolor: "rgba(16,185,129,0.12)",
          fontWeight: 700,
          letterSpacing: 0.4,
        },
      };
  }
}

