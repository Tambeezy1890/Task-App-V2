import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
import { useAuthContext } from "./AuthContext";

const TaskContext = createContext(null);

export const useTaskContext = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const { setMessage } = useAuthContext();
  const { user, loading } = useAuthContext();
  const [selectedTask, setSelectedTask] = useState(null);
  useEffect(() => {
    if (loading) return;
    if (!user) return;

    const loadTasks = async () => {
      try {
        const res = await api.get("/tasks/get-tasks");
        setTasks(res.data.tasks || res.data.task || []);
      } catch (err) {
        console.log(err);

        setMessage({
          text: err.response?.data?.message || "Failed to load tasks",
          id: Date.now(),
        });
      }
    };

    loadTasks();
  }, [user, loading, tasks]);

  const updateTask = async (id, taskData) => {
    try {
      const res = await api.patch(`/tasks/update-task/${id}`, taskData);

      setTasks((prev) =>
        prev.map((task) =>
          task._id === id ? res.data.task || res.data.updatedTask : task,
        ),
      );

      setSelectedTask(null);

      return res.data;
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || "Failed to update task",
        id: Date.now(),
      });
    }
  };

  const createTask = async (task) => {
    try {
      const res = await api.post("/tasks/create-task", task);

      setTasks((prev) => [...prev, res.data.task]);

      return res.data;
    } catch (err) {
      console.log(err);

      setMessage({
        text: err.response?.data?.message || "Failed to create task",
        id: Date.now(),
      });
    }
  };
  const deleteTask = async (id, task) => {
    try {
      const res = await api.delete(`tasks/delete-task/${task._id}`);
      setTasks((prev) =>
        prev.filter((task) =>
          task._id !== id ? res.data.task || res.data.deletedTask : task,
        ),
      );
      setSelectedTask(null);
      return res.data;
    } catch (err) {
      setMessage({
        text: err?.response?.data?.message || "Failed to delete task",
        id: Date.now(),
      });
    }
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        setTasks,
        createTask,
        selectedTask,
        setSelectedTask,
        updateTask,
        deleteTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
