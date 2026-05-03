import { useState } from "react";
import { useTaskContext } from "../contexts/Task.Context";

function TasksTable({ task }) {
  if (!task) return null;
  const { setSelectedTask, deleteTask, selectedTask } = useTaskContext();

  return (
    <div className="task-table">
      <div
        className="task-card"
        onClick={(e) => {
          e.stopPropagation();
          setSelectedTask(task);
        }}
      >
        <div className="task-title">
          <h3>{task.title}</h3>
        </div>

        <div className="task-body">
          <p>{task.description || "No description provided"}</p>
        </div>

        <div className="task-meta">
          <span className={`priority ${task.priority}`}>
            Priority: {task.priority}
          </span>

          <span className={`status ${task.status}`}>Status: {task.status}</span>

          <span className="due-date">
            Due:{" "}
            {task.dueDate
              ? new Date(task.dueDate).toLocaleDateString()
              : "No due date"}
          </span>
        </div>
        <div className="task-delete">
          <button
            onClick={(e) => {
              e.stopPropagation();

              deleteTask(task._id, task);
            }}
          >
            {""}
          </button>
        </div>
      </div>
    </div>
  );
}

export default TasksTable;
