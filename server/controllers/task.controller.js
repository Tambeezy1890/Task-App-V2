import Task from "../models/task.model.js";
import asyncHandler from "../services/async.handler.js";

export const createTask = asyncHandler(async (req, res) => {
  const requiredFields = ["title", "priority", "status"];
  const validFields = ["title", "description", "priority", "status", "dueDate"];
  const taskData = {};

  for (const field of validFields) {
    if (req.body[field]) {
      taskData[field] = req.body[field];
    }
  }

  const missingFields = requiredFields.filter((field) => !req.body[field]);

  if (missingFields.length > 0) {
    return res.status(400).json({
      success: false,
      message: `Missing required fields: ${missingFields.join(", ")}`,
    });
  }

  const newTask = await Task.create({
    ...taskData,
    user: req.user,
  });

  return res.status(201).json({
    success: true,
    message: "New task created",
    task: newTask,
  });
});

export const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find({ user: req.user });

  return res.status(200).json({
    success: true,
    message: tasks.length ? "Tasks retrieved" : "No tasks stored",
    tasks,
  });
});

export const getTask = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const task = await Task.findOne({ _id: id, user: req.user });

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Task retrieved",
    task,
  });
});

export const updateTask = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const validFields = ["title", "description", "priority", "status", "dueDate"];
  const taskData = {};

  for (const field of validFields) {
    if (req.body[field] !== undefined) {
      taskData[field] = req.body[field];
    }
  }

  if (Object.keys(taskData).length === 0) {
    return res.status(400).json({
      success: false,
      message: "No valid fields provided for update",
    });
  }

  const updatedTask = await Task.findOneAndUpdate(
    { _id: id, user: req.user },
    { $set: taskData },
    { new: true, runValidators: true },
  );

  if (!updatedTask) {
    return res.status(404).json({
      success: false,
      message: "Task not found or not authorized",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Task updated successfully",
    task: updatedTask,
  });
});

export const deleteTask = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const deletedTask = await Task.findOneAndDelete({
    _id: id,
    user: req.user,
  });

  if (!deletedTask) {
    return res.status(404).json({
      success: false,
      message: "Task not found or not authorized",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Task deleted",
    task: deletedTask,
  });
});
