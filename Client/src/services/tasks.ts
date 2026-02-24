import { Task, TaskPayload } from "../types/types";
import { axios } from "./axios";


export type GetTasksResponse = {
  items: Task[];
};

export type Lesson = {
  id: string;
  courseId: string;
  title: string;
  content: string;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CourseDetail = {
  id: string;
  title: string;
  image?: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  lessons: Lesson[];
};

export async function getTasks() {
  const response = await axios.get<GetTasksResponse>("/tasks");
  return response.data;
}

export async function getTask(id: string) {
  const response = await axios.get<Task>(`/tasks/${id}`);
  return response.data;
}


export async function createTask(payload: TaskPayload) {
  const res = await axios.post<Task>("/tasks", payload);
  return res.data;
}

export async function deleteTask(id: string) {
  const res = await axios.delete(`/tasks/${id}`);
  return res.data;
}

export async function updateTask(id: string, payload: TaskPayload) {
  const res = await axios.patch<Task>(`/tasks/${id}`, payload);
  return res.data;
}

