import { useEffect, useState } from "react";
import { useTaskContext } from "../contexts/Task.Context";
import TasksTable from "../components/TasksTable";
import SearchBar from "../components/SearchBar";

function Tasks() {
  const { tasks, setSelectedTask, selectedTask } = useTaskContext();
  const [search, setSearch] = useState("");

  const filteredTasks = tasks.filter((task) => task.title.includes(search));

  return (
    <div>
      <SearchBar onSearch={setSearch}></SearchBar>
      <div
        className="task-grid"
        onClick={(e) => {
          e.stopPropagation();
          setSelectedTask(null);
        }}
      >
        {search == ""
          ? tasks.map((task) => (
              <TasksTable task={task} key={task._id}></TasksTable>
            ))
          : filteredTasks.map((task) => (
              <TasksTable task={task} key={task._id}></TasksTable>
            ))}
      </div>
    </div>
  );
}
export default Tasks;
