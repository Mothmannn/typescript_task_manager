import TaskForm from "../components/TaskForm";
import { withAuthenticationRequired } from "@auth0/auth0-react";

export const ProtectedTaskForm = withAuthenticationRequired(TaskForm, {
  onRedirecting: () => <div>Redirecting to login...</div>,
});
