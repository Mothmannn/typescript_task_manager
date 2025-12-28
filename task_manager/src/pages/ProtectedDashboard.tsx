import Dashboard from "../components/TaskDashboard";
import { withAuthenticationRequired } from "@auth0/auth0-react";

export const ProtectedDashboard = withAuthenticationRequired(Dashboard, {
  onRedirecting: () => <div>Redirecting to login...</div>,
});
