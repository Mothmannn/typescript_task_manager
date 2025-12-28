import { Routes, Route } from "react-router-dom";
import ProtectedDashboard from "./components/TaskDashboard";
import TaskDetails from "./components/TaskDetails";
import ProtectedTaskForm from "./components/TaskForm";
import HomePage from "./components/HomePage";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<ProtectedDashboard />} />
        <Route path="/create" element={<ProtectedTaskForm />} />
        <Route path="/edit/:id" element={<ProtectedTaskForm />} />
        <Route path="/task/:id" element={<TaskDetails />} />
      </Routes>
    </>
  );
}

export default App;
