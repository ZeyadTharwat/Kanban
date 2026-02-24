import express from "express";
import * as TaskController from "../controllers/tasks.controller";

const router = express.Router();

router.get("/", TaskController.listTasks);
router.get("/:id", TaskController.getTask);
router.post("/", TaskController.createTask);
router.patch("/:id", TaskController.updateTask);
router.delete("/:id", TaskController.deleteTask);

export default router;
