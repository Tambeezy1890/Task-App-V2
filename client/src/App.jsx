import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import TaskForm from "./components/TasksForm";
import Tasks from "./pages/Tasks";
import { useTaskContext } from "./contexts/Task.Context";

function App() {
  const { setSelectedTask } = useTaskContext();

  return (
    <div>
      <Home></Home>

      <TaskForm></TaskForm>
      <Tasks> </Tasks>
    </div>
  );
}

export default App;
