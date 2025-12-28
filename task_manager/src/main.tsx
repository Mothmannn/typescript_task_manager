import { createRoot } from "react-dom/client";
import { TaskProvider } from "./context/TaskContext";
import { BrowserRouter } from "react-router-dom";
import Auth0ProviderWithNavigate from "./components/Auth0Provider.tsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Auth0ProviderWithNavigate>
      <TaskProvider>
        <App />
      </TaskProvider>
    </Auth0ProviderWithNavigate>
  </BrowserRouter>
);
