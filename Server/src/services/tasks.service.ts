import TaskModel from "../models/task";
import { assertObjectId } from "../utils/validateObjectId";

interface TaskDto {
  id: string;
  title: string;
  description: string;
  status: "backlog" | "review" | "in_progress" | "done";
  dueDate: Date;
  severity: "low" | "medium" | "high";
  notes?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

  interface CreateTaskPayload {
  title: string;
  description: string;
    status: "backlog" | "review" | "in_progress" | "done";
  dueDate: Date;
  severity: "low" | "medium" | "high";
  notes?: string;
}

interface ListTasksParams {
  status?: "backlog" | "review" | "in_progress" | "done";
  dueDate?: Date;
  severity?: "low" | "medium" | "high";
}

interface UpdateTaskPayload {
  title?: string;
  description?: string;
  status?: "backlog" | "review" | "in_progress" | "done";
  dueDate?: Date;
  severity?: "low" | "medium" | "high";
  notes?: string;
}

const toTaskDto = (t: any): TaskDto => {
  const { _id, ...rest } = t;
  return { id: _id.toString(), ...rest };
};

const createTask = async ({ title, description, status, dueDate, severity, notes }: CreateTaskPayload): Promise<TaskDto> => {
  if (!title) {
    const err = new Error("title is required");
    (err as any).statusCode = 400;
    throw err;
  }
  const doc = await TaskModel.create({ title, description, status, dueDate, severity, notes });
  return toTaskDto(doc.toObject());
};

const listTasks = async ({ status, dueDate, severity }: ListTasksParams = {}): Promise<TaskDto[]> => {
  const filter: any = {};
  if (status !== undefined) filter.status = status;
  if (dueDate !== undefined) filter.dueDate = dueDate;
  if (severity !== undefined) filter.severity = severity;

  const items = await TaskModel.find(filter).sort({ createdAt: -1 }).lean();
    return items.map(toTaskDto);
};

const getTaskById = async (id: string): Promise<TaskDto> => {
  assertObjectId(id, "Invalid task id");

  const task = await TaskModel.findById(id).lean();
  if (!task) {
    const err = new Error("Task not found");
    (err as any).statusCode = 404;
    throw err;
  }

    const taskDto: TaskDto = {
      id: task._id.toString(),
    title: task.title,
    description: task.description,
    status: task.status,
    dueDate: task.dueDate,
    severity: task.severity,
    notes: task.notes,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
  };

  return taskDto;
};

const updateTaskById = async (id: string, payload: UpdateTaskPayload): Promise<TaskDto> => {
  assertObjectId(id, "Invalid task id");

  const allowed = ["title", "description", "status", "dueDate", "severity", "notes"];
  const updates: any = {};
  for (const k of allowed) {
    if ((payload as any)[k] !== undefined) updates[k] = (payload as any)[k];
  }

  if (Object.keys(updates).length === 0) {
    const err = new Error("No valid fields to update");
    (err as any).statusCode = 400;
    throw err;
  }

  const doc = await TaskModel.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  }).lean();

  if (!doc) {
    const err = new Error("Task not found");
    (err as any).statusCode = 404;
    throw err;
  }
  return toTaskDto(doc);
};

const deleteTaskById = async (id: string): Promise<void> => {
  assertObjectId(id, "Invalid task id");

  const doc = await TaskModel.findByIdAndDelete(id).lean();
  if (!doc) {
    const err = new Error("Task not found");
    (err as any).statusCode = 404;
    throw err;
  }
  return;
};

export {
  createTask,
  listTasks,
  getTaskById,
  updateTaskById,
  deleteTaskById,
};
