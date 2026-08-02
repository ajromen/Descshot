import ReactDOM from "react-dom/client";
import SetupApp from "./setup/SetupApp.tsx";
import {ColorModeProvider} from "@/setup/providers/ColorModeProvider.tsx";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  // <React.StrictMode>
      <ColorModeProvider>
          <SetupApp />
      </ColorModeProvider>
  // </React.StrictMode>
);
