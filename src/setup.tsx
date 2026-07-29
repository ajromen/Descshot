import ReactDOM from "react-dom/client";
import SetupApp from "./setup/SetupApp.tsx";
import {ThemeProvider} from "@/providers/ThemeProvider.tsx";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  // <React.StrictMode>
      <ThemeProvider>
          <SetupApp />
      </ThemeProvider>
  // </React.StrictMode>
);
