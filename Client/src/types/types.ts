export type KanbanColumnProps = {
  status: TaskStatus;
  count: number;
  tasks: Task[];
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onTaskClick: (task: Task) => void;
};

export type TaskCardProps = {
  task: Task;
  onClick: (task: Task) => void;
};

export type TaskStatus = "backlog" | "in_progress" | "review" | "done";

export type Severity = "low" | "medium" | "high";

export type Task = {
  id:string;
  title: string;
  description: string;
  status: "backlog" | "review" | "in_progress" | "done";
  dueDate: Date;
  severity: "low" | "medium" | "high";
  notes?: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export type TaskDetailsDialogProps = {
  open: boolean;
  task: Task | null;
  onClose: () => void;
  onTaskUpdated?: (task: Task) => void;
};

export type TaskFormValues = {
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
  severity: Severity;
  notes: string;
};

export type TaskPayload = {
  title: string;
  description: string;
  status: "backlog" | "review" | "in_progress" | "done";
  dueDate: Date;
  severity: "low" | "medium" | "high";
  notes?: string;
};

export type AddTaskDialogProps = {
  open: boolean;
  onClose: () => void;
};
