import mongoose, { Document, Schema } from "mongoose";

export interface ITaskDocument extends Document {
  title: string;
  description: string;
  status: "backlog" | "review" | "in_progress" | "done";
  dueDate: Date;
  severity: "low" | "medium" | "high";
  notes?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const taskSchema = new Schema<ITaskDocument>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    status: { type: String, enum: ["backlog", "review", "in_progress", "done"], default: "backlog" },
    dueDate: { type: Date, required: true },
    severity: { type: String, enum: ["low", "medium", "high"], default: "medium" },
    notes: { type: String, trim: true, maxlength: 2000 },
  },
  { timestamps: true, versionKey: false }
);

taskSchema.index({ title: 1, status: 1, dueDate: 1 });

const TaskModel = mongoose.model<ITaskDocument>("Task", taskSchema);
export default TaskModel;
