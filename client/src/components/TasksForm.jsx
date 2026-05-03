import { useEffect, useState } from "react";
import { useTaskContext } from "../contexts/Task.Context";

function TaskForm() {
  const [taskData, setTaskData] = useState({
    title: "",
    description: "",
    priority: "",
    status: "",
    dueDate: "",
  });
  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setTaskData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const { createTask, selectedTask, updateTask } = useTaskContext();
  useEffect(() => {
    if (selectedTask) {
      setTaskData({
        title: selectedTask.title || "",
        description: selectedTask.description || "",
        priority: selectedTask.priority || "",
        status: selectedTask.status || "",
        dueDate: selectedTask.dueDate ? selectedTask.dueDate.split("T")[0] : "",
      });
    } else {
      setTaskData({
        title: "",
        description: "",
        priority: "",
        status: "",
        dueDate: "",
      });
    }
  }, [selectedTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (selectedTask) {
      await updateTask(selectedTask._id, taskData);
    } else {
      await createTask(taskData);
    }

    setTaskData({
      title: "",
      description: "",
      priority: "",
      status: "",
      dueDate: "",
    });
  };

  return (
    <div className="task-form">
      <div className="task-card">
        <form onSubmit={handleSubmit}>
          <table>
            <tbody>
              <tr>
                <td>Title:</td>
                <td>
                  <input
                    name="title"
                    type="text"
                    placeholder="Enter the task title"
                    onChange={handleOnChange}
                    value={taskData.title}
                    required
                  />
                </td>
              </tr>

              <tr>
                <td>Description:</td>
                <td>
                  <input
                    name="description"
                    type="text"
                    value={taskData.description}
                    placeholder="Enter the task description"
                    onChange={handleOnChange}
                  />
                </td>
              </tr>

              <tr>
                <td>Priority:</td>
                <td>
                  <select
                    name="priority"
                    value={taskData.priority}
                    onChange={handleOnChange}
                    required
                  >
                    <option value="">Select priority</option>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </td>
              </tr>

              <tr>
                <td>Status:</td>
                <td>
                  <select
                    name="status"
                    value={taskData.status}
                    onChange={handleOnChange}
                    required
                  >
                    <option value="">Select status</option>
                    <option value="to-do">To Do</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </td>
              </tr>

              <tr>
                <td>Due Date:</td>
                <td>
                  <input
                    name="dueDate" // ⚠️ important: match backend field
                    type="date"
                    value={taskData.dueDate}
                    onChange={handleOnChange}
                  />
                </td>
              </tr>
            </tbody>
          </table>

          <button type="submit">
            {selectedTask ? "Update Task" : "Create Task"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;
