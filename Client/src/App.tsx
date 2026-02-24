import { Routes, Route } from "react-router-dom";
import NotFound from "./pages/NotFound";
import KanbanPage from "./pages/Kanban";

function App() {

  return (
    <main className="page">
        <Routes>
          <Route path="*" element={<NotFound />} />
          <Route path="/" element={<KanbanPage />} />
        </Routes>
    </main>
  );
}

export default App;
