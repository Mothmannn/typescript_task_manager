import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTasks } from "../context/useTasks";
import PageLayout from "./PageLayout";
import type { Task } from "../models/Task.Model";

const TaskForm = () => {
  const { tasks, addTask, updateTask } = useTasks();
  const navigate = useNavigate();
  const { id } = useParams(); // undefined for create, task id for edit

  // If editing, populate the form with existing task

  const initialTask = id
    ? tasks.find((t) => t.id === id) ?? { title: "", description: "" }
    : { title: "", description: "" };

  const [formData, setFormData] = useState(initialTask);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (id) {
      updateTask({
        id,
        ...formData,
        completed: false,
        createdAt: new Date(),
      } as Task);
    } else {
      addTask({
        id: crypto.randomUUID(),
        ...formData,
        completed: false,
        createdAt: new Date(),
      } as Task);
    }
    navigate("/dashboard"); // Go back to dashboard
  };

  return (
    <PageLayout>
      <form
        className="d-flex justify-content-center align-items-center"
        onSubmit={handleSubmit}
      >
        <input className='m-4'
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Title"
          required
        />
        <textarea className='m-4'
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
        />
        <button type="submit">{id ? "Update Task" : "Create Task"}</button>
      </form>
    </PageLayout>
  );
};

export default TaskForm;