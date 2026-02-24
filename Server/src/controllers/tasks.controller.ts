import { Request, Response } from "express";
import asyncHandler from "../utils/asyncHandler";
import * as taskService from "../services/tasks.service";
import { getParam } from "../utils/queryParams";

const createTask = asyncHandler(async (req: Request, res: Response) => {
  const created = await taskService.createTask(req.body);
  res.status(201).json(created);
});

const listTasks = asyncHandler(async (req: Request, res: Response) => {
  const items = await taskService.listTasks(req.query);
  res.status(200).json({ items });
});

const getTask = asyncHandler(async (req: Request, res: Response) => {
  const item = await taskService.getTaskById(getParam(req, "id"));
  res.status(200).json(item);
});

const updateTask = asyncHandler(async (req: Request, res: Response) => {
  const updated = await taskService.updateTaskById(getParam(req, "id"), req.body);
  res.status(200).json(updated);
});

const deleteTask = asyncHandler(async (req: Request, res: Response) => {
  await taskService.deleteTaskById(getParam(req, "id"));
  res.status(204).send();
});

export { createTask, listTasks, getTask, updateTask, deleteTask };
