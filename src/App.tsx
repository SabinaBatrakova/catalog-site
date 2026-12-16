import { BrowserRouter } from "react-router-dom";
import { LangProvider } from "@/lib/lang";
import { AppRoutes } from "@/routes/AppRoutes";

function App() {
  return (
    <BrowserRouter>
      <LangProvider>
        <AppRoutes />
      </LangProvider>
    </BrowserRouter>
  );
}

export default App;