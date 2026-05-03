import { Router } from "express";
import { protect } from "../middleware/auth.middleware.js";
import {
  createTask,
  deleteTask,
  getTask,
  getTasks,
  updateTask,
} from "../controllers/task.controller.js";

const taskRouter = Router();

taskRouter.get("/get-tasks", protect, getTasks);
taskRouter.get("/get-task/:id", protect, getTask);
taskRouter.post("/create-task", protect, createTask);
taskRouter.patch("/update-task/:id", protect, updateTask);
taskRouter.delete("/delete-task/:id", protect, deleteTask);

export default taskRouter;
