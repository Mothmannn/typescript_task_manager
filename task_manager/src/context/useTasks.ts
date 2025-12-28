import { useContext } from "react";
import { TaskContext } from "../models/TaskContextObj";
import type { TaskContextType } from "../models/TaskContextObj";

export const useTasks = (): TaskContextType => {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error("useTasks must be used within a TaskProvider");
  }

  return context;
};
